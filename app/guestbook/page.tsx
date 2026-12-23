import { GuestbookForm } from "./GuestbookForm";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {getMessages} from "./action";
import {Suspense} from "react";
import {ensureUserInDb} from "@/lib/ensureUserInDb";

export default async function GuestbookPage() {

    return (
      <section className=" w-screen  p-10 h-screen">
        <div className="max-w-md mx-auto mb-10">
          <h1 className="text-2xl font-bold mb-4 text-center">Guestbook</h1>
          <GuestbookForm />
        </div>
        <Suspense fallback={<div className="text-center">Loading messages...</div>}>
          <MessageList/>
        </Suspense>
      </section>
    );
}

export async function MessageList(){
  const response = await ensureUserInDb();
  if(!response.success){
    return <div className="text-center text-red-500">Error: {response.message}, Please Login to continue</div>
  }
  const user = response.data?.user // can be further used to pass into getMessages but lets not complicate it more.
  const data = await getMessages();
  const messages = data.data



  return (
    <ul className="mt-4 grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-4 p-4 rounded ">
      {messages.map((m) => (
        <Card
          key={m.id}
          className="mb-4 hover:shadow-lg transition-shadow duration-300 hover:cursor-pointer"
        >
          <CardHeader>
            <CardTitle>{m.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{m.content}</p>
          </CardContent>
        </Card>
      ))}
    </ul>
  );
}

