"use client";

import { useActionState } from "react";
import { addMessage, type FormState } from "./action";

export function GuestbookForm() {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    addMessage,
    {},
  );

  return (
    <form action={formAction} className="space-y-2 border p-4 rounded-lg bg-white shadow-md">
      <input
        name="name"
        placeholder="Your name"
        className="w-full border p-2 rounded"
      />
      {state.errors?.name && (
        <p className="text-sm text-red-600">{state.errors.name[0]}</p>
      )}

      <textarea
        name="text"
        placeholder="Say hello"
        className="w-full border p-2 rounded"
      />
      {state.errors?.text && (
        <p className="text-sm text-red-600">{state.errors.text[0]}</p>
      )}

      <button
        disabled={pending}
        className="bg-black text-white px-4 py-2 rounded disabled:opacity-50 w-full hover:bg-gray-800 transition-colors duration-300 cursor-pointer"
      >
        {pending ? "Posting…" : "Post"}
      </button>
      {state.ok && <p className="text-sm text-green-700">Posted. Thank you! </p>}
      {state.errors?.user && (
        <p className="text-sm text-red-600">{state.errors.user[0]}</p>
      )}
    </form>
  );
}
