"use server";

import {z} from "zod";
import { messages } from "@/lib/message";
import { revalidatePath } from "next/cache";
import {auth, currentUser} from "@clerk/nextjs/server";
import {db} from "@/lib/db";
import {ensureUserInDb} from "@/lib/ensureUserInDb"

const Schema = z.object({
    name : z.string().trim().min(3, "Name must be at least 3 characters long").max(50, "Name must be at most 50 characters long"),
    text : z.string().trim().min(1, "Messages cannot be empty").max(500, "Messages must be at most 500 characters long")
});

export type FormState = {errors?: Record<string, string[]>; ok?: boolean;}

export async function addMessage(_prev:FormState,formData: FormData) {
  await auth.protect();
  const user = await currentUser();
  const parsed = Schema.safeParse({
    name: formData.get("name"),
    text: formData.get("text"),
  });
  if (!parsed.success) {
    console.log("Validation errors:", parsed.error);
    return { errors: parsed.error.flatten().fieldErrors };
  }

 if(user?.id)
 {
   const findUser = await db.user.findUnique({
     where: {
       email: user.emailAddresses[0].emailAddress
     },
   });
   
   if(!findUser)
   {
     return { errors: { user: ["User not found"] } };
   }
   const createdMessage = await db.message.create({
     data: {
       name: parsed.data.name,
       content: parsed.data.text,
       userId: findUser.id,
     },
     select: {
       id: true,
       name: true,
       content: true,
       userId: true,
     },
   });  
 }

  revalidatePath("/guestbook");
  return { ok: true };
}

export async function getMessages() {
  await auth.protect();
  const user = await currentUser(); 
  if(!user?.id)
  {
    return { ok: false, data: [] };
  }
  const findUser = await db.user.findUnique({
    where: {
      email: user.emailAddresses[0].emailAddress
    },
  });
  if(!findUser)
  {
    return { ok: false, data: [] };
  }
  const messagesFromDb = await db.message.findMany({
    where: {
      userId: findUser.id,
    },
    select: {
      id: true,
      name: true,
      content: true,
      userId: true,
    },
    orderBy: {
      id: 'desc',
    },
  });

  return { ok: true, data: messagesFromDb };
}