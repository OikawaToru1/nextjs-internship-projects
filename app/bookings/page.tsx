import {deleteBooking, getBookings} from "./action"
import {bookings} from "@/lib/booking";
import {BookingForm} from "./BookingForm"
import DeleteButton from "./delete-button"
import {auth, currentUser} from "@clerk/nextjs/server"
import {Suspense} from "react"
import BookingList from "./BookingList";
import {ensureUserInDb} from "@/lib/ensureUserInDb";

export default function BookingPage(){
return (
  <div className=" w-screen  p-10 h-screen">
    <div className="max-w-md mx-auto mb-10">
      <h1 className="text-2xl font-bold mb-4 text-center">Book a Trek</h1>
      <BookingForm />
    </div>

    <Suspense fallback={<div className="text-center ">Loading bookings...</div>}>
      <BookingListComponent />
    </Suspense>
  </div>
);
}


async function BookingListComponent(){
    const response = await ensureUserInDb();
    if(!response.success){
        return <div className="text-center text-red-500">Error: {response.message}, Please Login to continue</div>
    }
    
    const user = response.data?.user

    if(!user){
        return <div className="text-center text-red-500">Error: User not found</div>
    }

    return <BookingList userId={user.id} />
}


