import  { addMessage } from "./action";
import { messages} from "@/lib/message";
import { GuestbookForm } from "./GuestbookForm";

export default function GuestbookPage() {
    return (
      <section className="max-w-md mx-auto py-10 space-y-4">
        <GuestbookForm/>
        <ul>
          {messages.map((m) => (
            <li key={m.id}>
              <b>{m.name}:</b> {m.text}
            </li>
          ))}
        </ul>
      </section>
    );
}

