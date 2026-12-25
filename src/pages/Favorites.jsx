import CarCard from "../components/CarCard";
import { cars } from "../data/cars";

export default function Favorites({
  favorites,
  rentedCars,
  onFavorite,
  onRent,
}) {
  const favoriteCars = cars.filter((car) =>
    favorites.includes(car.id)
  );

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-16">
      <h1 className="text-4xl font-black">Sevimli avtomobillar</h1>

      <p className="mb-10 mt-3 text-gray-500">
        Siz saqlagan avtomobillar.
      </p>

      {favoriteCars.length > 0 ? (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {favoriteCars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              isFavorite={true}
              isRented={rentedCars.some((item) => item.id === car.id)}
              onFavorite={onFavorite}
              onRent={onRent}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white py-20 text-center text-gray-400">
          <p className="text-xl font-bold">Sevimlilar hozircha bo'sh</p>
          <p className="mt-2">Yurak belgisini bosib avtomobil saqlang.</p>
        </div>
      )}
    </main>
  );
}