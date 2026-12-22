import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export async function ensureUserInDb() {
//   await auth.protect();
  const user = await currentUser();
  if (!user) {
    return { success: false, message: "User not found" };
  }
  const isUser = await db.user.findUnique({
    where: {
      email: user.emailAddresses[0].emailAddress,
    },
    select: {
      id: true,
      email: true,
      name: true,
    },
  });

  if (!isUser) {
    const newUser = await db.user.create({
      data: {
        email: user.emailAddresses[0].emailAddress,
        name: user.firstName,
      },
      select: {
        id: true,
        email: true,
        name: true,
      },
    });
    if(!newUser) {
      return { success: false, message: "Failed to create user in the database" };
    }
    return { success: true, message: "User created in the database", data :{ user: newUser } };
  }

  return { success: true, message: "User is in the database", data :{ user: isUser } };
}
