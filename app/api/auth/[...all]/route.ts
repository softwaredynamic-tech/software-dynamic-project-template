import { auth } from "@/features/auth/server";
export function GET(request: Request) {
  return auth().handler(request);
}
export const POST = GET;
