import { UserRound, Heart, CarFront, CalendarCheck } from "lucide-react";

export default function Profile({ favorites, rentedCars }) {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 py-16">
      <h1 className="text-4xl font-black">Mening profilim</h1>

      <div className="mt-10 rounded-3xl bg-[#101827] p-8 text-white">
        <div className="flex items-center gap-5">
          <div className="rounded-full bg-blue-600 p-5">
            <UserRound size={35} />
          </div>

          <div>
            <h2 className="text-2xl font-bold">Foydalanuvchi</h2>
            <p className="text-gray-400">RENTECAR PRO mijozi</p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <Stat icon={<CarFront />} title="Avtomobillar" value="6" />
        <Stat icon={<Heart />} title="Sevimlilar" value={favorites.length} />
        <Stat
          icon={<CalendarCheck />}
          title="Buyurtmalar"
          value={rentedCars.length}
        />
      </div>
    </main>
  );
}

function Stat({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6">
      <div className="text-blue-600">{icon}</div>
      <p className="mt-5 text-3xl font-black">{value}</p>
      <p className="mt-1 text-sm text-gray-500">{title}</p>
    </div>
  );
}