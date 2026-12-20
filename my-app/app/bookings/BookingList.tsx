import {db} from "@/lib/db";
import DeleteButton from "./delete-button";

export default async function BookingList({ userId }: { userId: string }) {
  const bookings = await db.booking.findMany({
    where: { userId },
    orderBy: { id: "desc" },
  });

  return (
    <ul className="mt-4">
      {bookings.map((booking) => (
        <li key={booking.id} className="mb-2">
          <div className="flex justify-between items-center">
            <div>
              <p>
                <strong>Name:</strong> {booking.name}
              </p>
              <p>
                <strong>Trek:</strong> {booking.trek}
              </p>
              <p>
                <strong>People:</strong> {booking.people}
              </p>
            </div>
            <DeleteButton bookingId={booking.id} userId={booking.userId} />
          </div>
        </li>
      ))}
    </ul>
  );
}
