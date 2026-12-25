import {
  Heart,
  Fuel,
  Settings2,
  Users,
  Star,
  ArrowRight,
} from "lucide-react";
import { formatPrice } from "../data/cars";

export default function CarCard({
  car,
  isFavorite,
  onFavorite,
  onRent,
  isRented,
}) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden bg-gray-100">
        <img
          src={car.image}
          alt={car.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <button
          onClick={() => onFavorite(car.id)}
          className="absolute right-4 top-4 rounded-full bg-white p-3 shadow-md"
        >
          <Heart
            size={20}
            className={
              isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"
            }
          />
        </button>

        <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-xs font-bold">
          {car.category}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">{car.name}</h3>
          <span className="flex items-center gap-1 text-sm text-yellow-500">
            <Star size={15} className="fill-yellow-400" />
            {car.rating}
          </span>
        </div>

        <p className="mt-2 text-sm text-gray-400">{car.year} yil</p>

        <div className="my-5 grid grid-cols-3 gap-2 border-y border-gray-100 py-4">
          <div className="flex flex-col items-center gap-1 text-gray-500">
            <Settings2 size={18} />
            <span className="text-xs">{car.transmission}</span>
          </div>

          <div className="flex flex-col items-center gap-1 text-gray-500">
            <Fuel size={18} />
            <span className="text-xs">{car.fuel}</span>
          </div>

          <div className="flex flex-col items-center gap-1 text-gray-500">
            <Users size={18} />
            <span className="text-xs">{car.seats} kishi</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xl font-black text-blue-600">
              {formatPrice(car.price)}
            </p>
            <p className="text-xs text-gray-400">1 kun uchun</p>
          </div>

          <button
            disabled={isRented}
            onClick={() => onRent(car)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:bg-green-600"
          >
            {isRented ? "Ijarada" : "Ijaraga olish"}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}