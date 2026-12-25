import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import CarCard from "../components/CarCard";
import { cars } from "../data/cars";

export default function Home({
  favorites,
  rentedCars,
  onFavorite,
  onRent,
}) {
  const [search, setSearch] = useState("");

  const filteredCars = cars
    .filter((car) =>
      car.name.toLowerCase().includes(search.toLowerCase())
    )
    .slice(0, 3);

  return (
    <>
      <Hero />

      <SearchBar search={search} setSearch={setSearch} />

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <p className="font-bold uppercase tracking-widest text-blue-600">
              Bizning avtomobillar
            </p>
            <h2 className="mt-2 text-3xl font-black md:text-4xl">
              Mashhur avtomobillar
            </h2>
          </div>

          <Link
            to="/cars"
            className="hidden items-center gap-2 font-bold text-blue-600 sm:flex"
          >
            Barchasi <ArrowRight size={18} />
          </Link>
        </div>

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
          <p className="py-10 text-center text-gray-500">
            Avtomobil topilmadi.
          </p>
        )}

        <Link
          to="/cars"
          className="mt-10 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white hover:bg-blue-700 sm:hidden"
        >
          Barcha avtomobillar <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}