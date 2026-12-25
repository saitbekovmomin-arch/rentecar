import { ArrowRight, ShieldCheck, Star } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#101827] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-blue-300">
            <ShieldCheck size={17} />
            Ishonchli avtomobil ijarasi
          </div>

          <h1 className="text-4xl font-black leading-tight md:text-6xl">
            Safaringizni
            <span className="block text-blue-500">biz bilan</span>
            boshlang.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-400">
            O'zingizga mos avtomobilni tanlang. Qulay, tez va ishonchli
            avtomobil ijarasi xizmati.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/cars"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold transition hover:bg-blue-700"
            >
              Mashinalarni ko'rish
              <ArrowRight size={19} />
            </Link>

            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Star className="fill-yellow-400 text-yellow-400" />
              4.9/5 mijozlar bahosi
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-blue-600/20 blur-3xl" />
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200"
            alt="Premium avtomobil"
            className="relative w-full rounded-3xl object-cover shadow-2xl"
          />
          <div className="absolute bottom-5 left-5 rounded-2xl bg-white p-4 text-gray-900 shadow-xl">
            <p className="text-sm text-gray-500">Bizning xizmatimiz</p>
            <p className="text-xl font-black">Premium quality</p>
          </div>
        </div>
      </div>
    </section>
  );
}