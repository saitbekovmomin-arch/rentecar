import { CarFront } from "lucide-react";
import BookingCard from "../components/BookingCard";

export default function RentedCars({ rentedCars, onCancel }) {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-16">
      <p className="font-bold uppercase tracking-widest text-blue-600">
        Buyurtmalarim
      </p>

      <h1 className="mt-3 text-4xl font-black">Ijaraga olinganlar</h1>

      <p className="mb-10 mt-3 text-gray-500">
        Siz ijaraga olgan avtomobillar ro'yxati.
      </p>

      {rentedCars.length > 0 ? (
        <div className="space-y-5">
          {rentedCars.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onCancel={onCancel}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white py-20 text-center">
          <CarFront className="mx-auto text-gray-300" size={65} />
          <h2 className="mt-5 text-2xl font-bold">
            Hozircha buyurtmalar yo'q
          </h2>
          <p className="mt-2 text-gray-400">
            O'zingizga yoqqan avtomobilni ijaraga oling.
          </p>
        </div>
      )}
    </main>
  );
}