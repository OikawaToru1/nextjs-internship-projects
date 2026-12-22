"use client"

import { deleteBooking, type FormState } from "./action";

export default function DeleteButton({ bookingId , userId }: { bookingId: number; userId: string }) {
    return (
      <button
        onClick={() => deleteBooking(bookingId, userId)}
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-300 cursor-pointer"
      >
        Delete
      </button>
    );}