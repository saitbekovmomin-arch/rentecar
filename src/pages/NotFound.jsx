import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <h1 className="text-8xl font-black text-blue-600">404</h1>
      <h2 className="mt-5 text-3xl font-bold">Sahifa topilmadi</h2>
      <p className="mt-3 text-gray-500">
        Siz qidirayotgan sahifa mavjud emas.
      </p>

      <Link
        to="/"
        className="mt-8 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white"
      >
        Bosh sahifaga qaytish
      </Link>
    </main>
  );
}