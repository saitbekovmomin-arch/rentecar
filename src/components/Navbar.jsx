import { Link, NavLink } from "react-router-dom";
import { CarFront, Heart, Menu, UserRound, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Bosh sahifa", path: "/" },
    { name: "Avtomobillar", path: "/cars" },
    { name: "Ijaradagilar", path: "/rented" },
    { name: "Sevimlilar", path: "/favorites" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-blue-600 p-2 text-white">
            <CarFront size={25} />
          </div>
          <span className="text-2xl font-black tracking-tight">
            RENT<span className="text-blue-600">ECAR.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-500 hover:text-blue-600"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/profile"
          className="hidden items-center gap-2 rounded-xl bg-gray-100 px-5 py-3 font-semibold hover:bg-blue-50 md:flex"
        >
          <UserRound size={18} />
          Profil
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 md:hidden"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t bg-white p-5 md:hidden">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-gray-700"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/profile" onClick={() => setMenuOpen(false)}>
            Profil
          </Link>
        </nav>
      )}
    </header>
  );
}