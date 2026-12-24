import {Suspense} from "react";
import {ensureUserInDb} from "@/lib/ensureUserInDb";
import ErrorImage from "@/public/404 error lost in space-rafiki.svg"
import Image from "next/image";
import {MoveDown} from "lucide-react";
import man from "@/public/cozy_pixel_morning_mood_transparent.png"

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
    return (
      <div className=" w-screen   ">
        <div className="  ">
          <Image
            src={ErrorImage}
            height={200}
            width={200}
            alt="Error"
            className="mx-auto mt-4 w-1/2 max-w-sm"
          />
          <p className="text-center text-xl leading-relaxed text-blue-600">
            {" "}
            {response.message} !!! <br/> Seems like you're not a user
            yet !
          </p>
        </div>
      </div>
    );
  }

  const userName = response.data?.user.name?.split(" ")[0] || "User";

  return (
    <div className="text-center text-xl leading-relaxed flex flex-col justify-between  gap-28 h-screen w-full ">
      <div>
        <h2 className="text-4xl  mb-4 text-black font-extrabold font-sans">
          {" "}
          Full Stack Internship with Next.js
        </h2>
        <div className="flex gap-8 justify-center items-center">
          <div className="flex flex-col gap-4 justify-center items-center">
            <Image
              src={man}
              alt="Sign In"
              className="mx-auto mt-4 w-1/2 max-w-sm"
            />
            <p className="text-center text-xl leading-relaxed text-blue-500">
              {" "}
              Welcome {userName} !
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-4 text-center text-xl leading-relaxed  font-bold   ">
        <span className="text-black block ">
          {" "}
          What's Up ahead ? Wanna know ?{" "}
        </span>

        <span className="text-blue-600 block">
          <MoveDown className="inline-block ml-2 animate-bounce" />
        </span>
      </div>

      <div className="bottom-0 w-full flex justify-center items-center gap-4 text-center text-xl leading-relaxed  font-bold   ">
        <p>Nothings :p </p>
      </div>
    </div>
  );
}
