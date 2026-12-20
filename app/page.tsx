import {auth , currentUser} from "@clerk/nextjs/server";
import {Suspense} from "react";
import {db} from "@/lib/db"


export default async function Home() {
  

  return (
    <div className="flex flex-col items-center pt-32 min-h-screen py-2">
     <Suspense fallback={<div>Loading...</div>}>
       <UserData/>
      </Suspense>
    </div>
  );
}



async function UserData() {
  await auth.protect();
  const user = await currentUser();
  if (!user) {
    return <div>Error my fren</div>;
  }
  console.log("User data",user.emailAddresses[0].emailAddress);
  try{
    const userData = await db.user.findUnique({
      where: {
        email: user.emailAddresses[0].emailAddress
      }
    });
    console.log("User data from database", userData);
   
    if(!userData){
      await db.user.create({
        data: {
          email: user.emailAddresses[0].emailAddress,
          name: user.firstName + " " + user.lastName,
        }
      });
    }
  }
  catch(err){
    console.log(err);
  }
 
  return <div>Hey dude, {user.firstName} {user.lastName}!</div>;
}
