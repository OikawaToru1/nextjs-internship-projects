"use server"

import { z } from "zod";
import { revalidatePath } from "next/cache";
import {bookings} from "@/lib/booking";
import {db} from "@/lib/db";
import {auth, currentUser} from "@clerk/nextjs/server";

const Schema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters long").max(50, "Name must be at most 50 characters long"),
  trek: z.string().trim().min(1, "Trek cannot be empty").max(100, "Trek must be at most 100 characters long"),
  people: z.number().int().min(1, "People must be at least 1").max(100, "People must be at most 100"),
});

export type FormState = { errors? : Record<string, string[]>; ok?: boolean; }

export async function addBooking(_prev: FormState, formData: FormData) {
  await auth.protect();
  const user = await currentUser();
  const parsed = Schema.safeParse({
    name: formData.get("name"),
    trek: formData.get("trek"),
    people: Number(formData.get("people")),
  });

  if (!parsed.success) {
    console.log("Validation errors:", parsed.error);
    return { errors: parsed.error.flatten().fieldErrors };
  }
  const createdBooking = await db.booking.create({
    data: {
      name: parsed.data.name,
      trek: parsed.data.trek,
      people: parsed.data.people,
      userId:  user?.id || "",
    },
    select: {
      id: true,
      name: true,
      trek: true,
      people: true,
      userId: true,
    },
  });

  bookings.unshift({ id: createdBooking.id, ...parsed.data, userId: user?.id || "" });
  revalidatePath("/bookings");
 

  
  return { ok: true, data: createdBooking };
}


export async function deleteBooking(bookingId : number, userId : string){
  await auth.protect();
  const user = await currentUser();

  if(user?.id !== userId){
    throw new Error("Unauthorized");
  }

   await db.booking.deleteMany({
    where : {
      id : bookingId,
      userId : userId,
    }
  });
    revalidatePath("/bookings");
}

export async function getBookings(userId: string) : Promise<{ ok: boolean; data: { id: number; name: string; trek: string; people: number; userId: string }[] }> {
  const allBookings = await db.booking.findMany({
    where : {
      userId :  userId,
    },
    select: {
      id: true,
      name: true,
      trek: true,
      people: true,
      userId: true,
    },
  });
  
  bookings.unshift(...allBookings);
  console.log("Bookings fetched from database:", allBookings);
  revalidatePath("/bookings");

  return { ok: true, data: allBookings };
}

