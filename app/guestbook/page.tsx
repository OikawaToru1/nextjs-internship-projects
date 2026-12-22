import { GuestbookForm } from "./GuestbookForm";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {getMessages} from "./action";
import {Suspense} from "react";
import {ensureUserInDb} from "@/lib/ensureUserInDb";

export default async function GuestbookPage() {

    return (
      <section className="max-w-md mx-auto py-10 space-y-4">
        <GuestbookForm />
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
    <ul className="space-y-4" >
      {messages.map((m) => (
        <Card key={m.id} className="mb-4">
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

