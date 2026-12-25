"use server";
import { revalidatePath } from "next/cache";
import { currentUser } from "../auth/server";
import { db } from "@/lib/db";
import { notes } from "./schema";
import { noteInput } from "./input";
export async function saveNote(data: FormData) {
  const user = await currentUser();
  if (!user) throw Error("Unauthorized");
  const body = noteInput.parse(data.get("body"));
  await db().insert(notes).values({ owner: user.id, body });
  revalidatePath("/");
}
