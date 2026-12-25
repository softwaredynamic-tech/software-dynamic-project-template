import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { headers } from "next/headers";
import { db, required } from "@/lib/db";
import * as schema from "./schema";
function createAuth() {
  const local = process.env.NODE_ENV !== "production";
  const baseURL = local
    ? required("BETTER_AUTH_URL")
    : process.env.BETTER_AUTH_URL || required("RENDER_EXTERNAL_URL");
  if (local && !/^http:\/\/127\.0\.0\.1:\d+$/.test(baseURL)) throw Error("Local auth needs loopback");
  if (!local && !baseURL.startsWith("https://")) throw Error("Use HTTPS");
  return betterAuth({
    baseURL,
    secret: required("BETTER_AUTH_SECRET"),
    database: drizzleAdapter(db(), { provider: "pg", schema }),
    advanced: { cookiePrefix: `sd_${new URL(baseURL).host.replace(/[^a-z0-9]/gi, "_")}` },
    emailAndPassword: { enabled: local },
    socialProviders: local
      ? {}
      : {
          google: {
            clientId: required("GOOGLE_CLIENT_ID"),
            clientSecret: required("GOOGLE_CLIENT_SECRET"),
          },
        },
  });
}
let instance: ReturnType<typeof createAuth> | undefined;
export function auth() {
  instance ??= createAuth();
  return instance;
}
export async function currentUser() {
  return (await auth().api.getSession({ headers: await headers() }))?.user;
}
