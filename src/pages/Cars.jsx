import { useState } from "react";
import CarCard from "../components/CarCard";
import { cars } from "../data/cars";

export default function Cars({
  favorites,
  rentedCars,
  onFavorite,
  onRent,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Barchasi");

  const filteredCars = cars.filter((car) => {
    const matchesSearch = car.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "Barchasi" || car.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-16">
      <p className="font-bold uppercase tracking-widest text-blue-600">
        Bizning avtopark
      </p>

      <h1 className="mt-3 text-4xl font-black">Barcha avtomobillar</h1>

      <div className="my-10 flex flex-col gap-4 md:flex-row">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Avtomobil qidirish..."
          className="flex-1 rounded-xl border border-gray-200 bg-white px-5 py-4 outline-none focus:border-blue-500"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-gray-200 bg-white px-5 py-4 outline-none"
        >
          <option>Barchasi</option>
          <option>Sedan</option>
          <option>Premium</option>
          <option>SUV</option>
        </select>
      </div>

      <p className="mb-6 text-gray-500">
        Topildi: {filteredCars.length} ta avtomobil
      </p>

      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {filteredCars.map((car) => (
          <CarCard
            key={car.id}
            car={car}
            isFavorite={favorites.includes(car.id)}
            isRented={rentedCars.some((item) => item.id === car.id)}
            onFavorite={onFavorite}
            onRent={onRent}
          />
        ))}
      </div>

      {filteredCars.length === 0 && (
        <p className="py-16 text-center text-gray-400">
          Hech qanday avtomobil topilmadi.
        </p>
      )}
    </main>
  );
}