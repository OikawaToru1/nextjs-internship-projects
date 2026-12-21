import { GuestbookForm } from "./GuestbookForm";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {getMessages} from "./action";
import {Suspense} from "react";

export default async function GuestbookPage() {

    return (
      <section className="max-w-md mx-auto py-10 space-y-4">
        <GuestbookForm/>
        <Suspense fallback={<div>Loading messages...</div>}>
          <MessageList/>
        </Suspense>
      </section>
    );
}

export async function MessageList(){
  const {data: messages} = await getMessages();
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

