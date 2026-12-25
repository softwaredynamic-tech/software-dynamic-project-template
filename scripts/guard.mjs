import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
export function blocked(command, branch) {
  if (
    /\bgit\s+push\b/.test(command) &&
    (!branch || branch === "main" || /\bmain\b|--mirror|--all/.test(command))
  )
    return true;
  return /\b(render\s+deploys?\s+(create|start)|drizzle-kit\s+(push|drop)|npm\s+run\s+db:migrate|drop\s+(database|schema)|git\s+reset\s+--hard)\b/i.test(
    command,
  );
}
if (import.meta.main) {
  const event = JSON.parse(readFileSync(0, "utf8"));
  const branch = execFileSync("git", ["branch", "--show-current"], { encoding: "utf8" }).trim();
  if (blocked(event.tool_input?.command ?? "", branch)) {
    console.error(
      "Operación reservada para revisión manual. Usa una rama y la base local del worktree.",
    );
    process.exitCode = 2;
  }
}
