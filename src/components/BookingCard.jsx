import { CalendarDays, CarFront, XCircle } from "lucide-react";
import { formatPrice } from "../data/cars";

export default function BookingCard({ booking, onCancel }) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:flex-row md:items-center">
      <img
        src={booking.image}
        alt={booking.name}
        className="h-40 w-full rounded-xl object-cover md:w-56"
      />

      <div className="flex-1">
        <h3 className="text-xl font-bold">{booking.name}</h3>
        <p className="mt-2 text-gray-500">{booking.category}</p>

        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
          <CalendarDays size={18} />
          Ijara boshlangan: {booking.date}
        </div>

        <p className="mt-3 font-bold text-blue-600">
          {formatPrice(booking.price)} / kun
        </p>
      </div>

      <button
        onClick={() => onCancel(booking.id)}
        className="flex items-center justify-center gap-2 rounded-xl border border-red-100 px-5 py-3 font-semibold text-red-500 hover:bg-red-50"
      >
        <XCircle size={18} />
        Bekor qilish
      </button>
    </div>
  );
}