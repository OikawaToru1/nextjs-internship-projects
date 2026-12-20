"use server";

import {z} from "zod";
import { messages } from "@/lib/message";
import { revalidatePath } from "next/cache";

const Schema = z.object({
    name : z.string().trim().min(3, "Name must be at least 3 characters long").max(50, "Name must be at most 50 characters long"),
    text : z.string().trim().min(1, "Messages cannot be empty").max(500, "Messages must be at most 500 characters long")
});

export type FormState = {errors?: Record<string, string[]>; ok?: boolean;}

export async function addMessage(_prev:FormState,formData: FormData) {
  const parsed = Schema.safeParse({
    name: formData.get("name"),
    text: formData.get("text"),
  });
  if (!parsed.success) {
    console.log("Validation errors:", parsed.error);
    return { errors: parsed.error.flatten().fieldErrors };
  }
  messages.unshift({ id: Date.now(), ...parsed.data });
  revalidatePath("/guestbook");
  return { ok: true };
}