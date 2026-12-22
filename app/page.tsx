import {auth , currentUser} from "@clerk/nextjs/server";
import {Suspense} from "react";
import {db} from "@/lib/db"
import {ensureUserInDb} from "@/lib/ensureUserInDb";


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
  const response = await ensureUserInDb();

  if(!response.success) {
    return <div>{response.message} Please Log in to use services</div>
  }

  const userName = response.data?.user.name?.split(" ")[0] || "User";

  return(<div>Hey dude!  {userName} </div>)
}
