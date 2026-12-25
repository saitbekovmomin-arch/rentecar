
import { CarFront, Send } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#101827] px-5 py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 text-2xl font-black">
            <CarFront className="text-blue-500" />
            RENTE<span className="text-blue-500">CAR.</span>
          </div>

          <p className="mt-5 max-w-sm leading-7 text-gray-400">
            Har bir safaringiz uchun ishonchli va qulay avtomobil ijarasi.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Sahifalar</h3>
          <div className="flex flex-col gap-3 text-gray-400">
            <Link to="/">Bosh sahifa</Link>
            <Link to="/cars">Avtomobillar</Link>
            <Link to="/rented">Ijaradagilar</Link>
            <Link to="/favorites">Sevimlilar</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold">Biz bilan bog'laning</h3>
          <div className="flex gap-4 text-blue-400">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-2xl font-bold"
            >
              ◎
            </a>

            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
            >
              <Send size={22} />
            </a>
          </div>
          <p className="mt-5 text-gray-400">
            Toshkent, O'zbekiston
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-7 text-center text-sm text-gray-500">
        © 2026 RENTE CAR PRO. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}
