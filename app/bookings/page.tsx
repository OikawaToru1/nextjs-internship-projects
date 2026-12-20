import {deleteBooking, getBookings} from "./action"
import {bookings} from "@/lib/booking";
import {BookingForm} from "./BookingForm"
import DeleteButton from "./delete-button"
import {auth, currentUser} from "@clerk/nextjs/server"
import {Suspense} from "react"
import BookingList from "./BookingList";

export default function BookingPage(){
return (
  <div className="mx-auto py-10">
    <div className="max-w-md mx-auto mb-10">
      <h1 className="text-2xl font-bold mb-4 text-center">Book a Trek</h1>
      <BookingForm />
    </div>

    <Suspense fallback={<div>Loading bookings...</div>}>
      <BookingListComponent />
    </Suspense>
  </div>
);
}


async function BookingListComponent(){
    await auth.protect();
    const user = await currentUser();

    if(!user){
        return <div className="text-center text-red-500">Error: User not found</div>
    }

    return <BookingList userId={user.id} />
}


