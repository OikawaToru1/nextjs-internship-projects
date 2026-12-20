import  { addMessage } from "./action";
import { messages} from "@/lib/message";
import { GuestbookForm } from "./GuestbookForm";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";

export default function GuestbookPage() {
    return (
      <section className="max-w-md mx-auto py-10 space-y-4">
        <GuestbookForm/>
        <ul className="space-y-4" >
          {messages.map((m) => (
           <Card key={m.id} className="mb-4">
             <CardHeader>
               <CardTitle>{m.name}</CardTitle>
             </CardHeader>
             <CardContent>
               <p>{m.text}</p>
             </CardContent>
           </Card>
          ))}
        </ul>
      </section>
    );
}

