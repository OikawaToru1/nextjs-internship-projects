"use client";

import {useActionState} from "react";   
import {addBooking, type FormState} from "./action";

export function BookingForm(){
    const [state, formAction, pending] = useActionState<FormState, FormData>(
        addBooking,
        {},
    );

    return(
        <form action={formAction} className="space-y-2  border p-4 rounded shadow-md bg-white">
            <input name="name" placeholder="Your name" className="w-full border p-2 rounded"/>
            {state.errors?.name && (
                <p className="text-sm text-red-600">{state.errors.name[0]}</p>
            )}

            <input name="trek" placeholder="Trek name" className="w-full border p-2 rounded"/>
            {state.errors?.trek && (
                <p className="text-sm text-red-600">{state.errors.trek[0]}</p>
            )}

            <input type="number" name="people" placeholder="Number of people" className="w-full border p-2 rounded"/>
            {state.errors?.people && (
                <p className="text-sm text-red-600">{state.errors.people[0]}</p>
            )}

            <button disabled={pending} className="bg-black text-white px-4 py-2 rounded disabled:opacity-50 w-full hover:bg-gray-800 transition-colors duration-300 cursor-pointer">
                {pending ? "Booking…" : "Book"}
            </button>
            {state.ok && <p className="text-sm text-center m-2 text-green-700">Booking successful. Thank you! </p>}
            {state.errors?.user && (
                <p className="text-sm text-red-600">{state.errors.user[0]}</p>
            )}
        </form>
    );
}