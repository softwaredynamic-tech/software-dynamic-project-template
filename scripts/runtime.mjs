import { createHash, randomBytes } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { execFileSync, spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import pg from "pg";
import { migrateDatabase } from "./migrate.mjs";
export function identity(path, mode) {
  return "sd_" + createHash("sha256").update(`${path}|${mode}`).digest("hex").slice(0, 14);
}
export async function port() {
  const socket = createServer();
  await new Promise((ok, fail) => socket.once("error", fail).listen(0, "127.0.0.1", ok));
  const free = socket.address().port;
  await new Promise((ok) => socket.close(ok));
  return free;
}
function docker(...args) {
  return execFileSync("docker", args, { encoding: "utf8" }).trim();
}
async function database(id) {
  const names = docker("ps", "-a", "--format", "{{.Names}}").split("\n");
  if (!names.includes(id))
    docker(
      "run",
      "-d",
      "--name",
      id,
      "--label",
      `sd.owner=${id}`,
      "-e",
      `POSTGRES_PASSWORD=${randomBytes(24).toString("hex")}`,
      "-p",
      "127.0.0.1::5432",
      "-v",
      `${id}:/var/lib/postgresql/data`,
      "postgres:17-alpine",
    );
  if (docker("inspect", "-f", '{{index .Config.Labels "sd.owner"}}', id) !== id)
    throw Error("Container name conflict");
  docker("start", id);
  const host = docker("port", id, "5432/tcp");
  if (!/^127\.0\.0\.1:\d+$/.test(host)) throw Error("Expected loopback database");
  const pass = docker("inspect", "-f", "{{json .Config.Env}}", id);
  const password = JSON.parse(pass)
    .find((v) => v.startsWith("POSTGRES_PASSWORD="))
    .split("=")[1];
  return `postgres://postgres:${password}@${host}/postgres`;
}
async function start(mode) {
  const test = mode === "e2e";
  const id = identity(process.cwd(), test ? "e2e" : "dev");
  if (mode === "stop") {
    for (const key of ["dev", "e2e"]) {
      const name = identity(process.cwd(), key);
      if (docker("ps", "--format", "{{.Names}}").split("\n").includes(name)) docker("stop", name);
    }
    return;
  }
  if (!["dev", "e2e", "info"].includes(mode)) throw Error("Expected dev, info, stop or e2e");
  if (mode === "info") {
    console.log(id, readFileSync(".local/dev.url", "utf8"));
    return;
  }
  const url = process.env[test ? "SD_E2E_DATABASE_URL" : "SD_DEV_DATABASE_URL"] || (await database(id));
  const parsed = new URL(url);
  if (
    !["localhost", "127.0.0.1"].includes(parsed.hostname) ||
    parsed.search ||
    !["postgresql:", "postgres:"].includes(parsed.protocol)
  )
    throw Error("Local PostgreSQL only");
  if (test && process.env.SD_E2E_DATABASE_URL && !parsed.pathname.endsWith("_e2e"))
    throw Error("Use a disposable database ending in _e2e");
  for (let i = 0; i < 60; i++) {
    const c = new pg.Client({ connectionString: url });
    try {
      await c.connect();
      break;
    } catch (err) {
      if (i === 59) throw err;
      await delay(500);
    } finally {
      await c.end();
    }
  }
  await migrateDatabase(url);
  const p = await port(),
    origin = `http://127.0.0.1:${p}`;
  mkdirSync(".local", { recursive: true });
  writeFileSync(`.local/${mode}.url`, origin);
  console.log(id, origin);
  const env = {
    ...process.env,
    DATABASE_URL: url,
    BETTER_AUTH_URL: origin,
    BETTER_AUTH_SECRET: randomBytes(40).toString("hex"),
    SD_PORT: String(p),
  };
  const child = spawn(
    test ? "playwright" : "next",
    test ? ["test"] : ["dev", "-H", "127.0.0.1", "-p", String(p)],
    { stdio: "inherit", env },
  );
  for (const signal of ["SIGTERM", "SIGINT"]) process.on(signal, () => child.kill(signal));
  child.on("exit", (code) => {
    process.exitCode = code ?? 1;
  });
}
if (import.meta.main) await start(process.argv[2]);
