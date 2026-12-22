import {db} from "@/lib/db";
import DeleteButton from "./delete-button";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {getBookings } from "./action";

export default async function BookingList({ userId }: { userId: string }) {
  const { data: bookings } = await getBookings(userId);

  return (
    <ul className="mt-4 grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-4 p-4 rounded ">
      {bookings.map((booking) => (
       <Card key={booking.id} className="mb-4 hover:shadow-lg transition-shadow duration-300 hover:cursor-pointer">
         <CardHeader>
           <CardTitle className="mx-auto font-bold uppercase">{booking.name}</CardTitle>
         </CardHeader>
         <CardContent className="space-y-2 flex">
            <div className="flex-1 gap-2">
              <p className="font-semibold"><strong>Trek:</strong> {booking.trek}</p>
              <p className="font-semibold"><strong>People:</strong> {booking.people}</p>
            </div>
           <DeleteButton bookingId={booking.id} userId={booking.userId} />
         </CardContent>
       </Card>
      ))}
    </ul>
  );
}

  