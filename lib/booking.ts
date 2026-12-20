import {auth, currentUser} from "@clerk/nextjs/server";
import {getBookings} from "@/app/bookings/action";

export type Booking = {
    id : number;
    name : string;
    trek : string;
    people : number;
    userId : string;
}

export const bookings: Booking[] = [];





