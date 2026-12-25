import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Cars from "./pages/Cars";
import RentedCars from "./pages/RentedCars";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [favorites, setFavorites] = useState(() =>
    readStorage("favorites", [])
  );

  const [rentedCars, setRentedCars] = useState(() =>
    readStorage("rentedCars", [])
  );

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("rentedCars", JSON.stringify(rentedCars));
  }, [rentedCars]);

  function handleFavorite(id) {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  }

  function handleRent(car) {
    const alreadyRented = rentedCars.some(
      (item) => item.id === car.id
    );

    if (alreadyRented) return;

    const booking = {
      ...car,
      date: new Date().toLocaleDateString("uz-UZ"),
    };

    setRentedCars((prev) => [...prev, booking]);

    alert(`${car.name} ijaraga olindi!`);
  }

  function handleCancel(id) {
    const confirmed = window.confirm(
      "Ushbu ijara buyurtmasini bekor qilmoqchimisiz?"
    );

    if (confirmed) {
      setRentedCars((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  }

  const sharedProps = {
    favorites,
    rentedCars,
    onFavorite: handleFavorite,
    onRent: handleRent,
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home {...sharedProps} />} />

        <Route path="/cars" element={<Cars {...sharedProps} />} />

        <Route
          path="/rented"
          element={
            <RentedCars
              rentedCars={rentedCars}
              onCancel={handleCancel}
            />
          }
        />

        <Route
          path="/favorites"
          element={<Favorites {...sharedProps} />}
        />

        <Route
          path="/profile"
          element={
            <Profile
              favorites={favorites}
              rentedCars={rentedCars}
            />
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  );
}