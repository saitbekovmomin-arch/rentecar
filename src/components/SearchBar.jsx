import { Search } from "lucide-react";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="mx-auto -mt-8 max-w-5xl px-5">
      <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xl">
        <Search className="ml-3 text-gray-400" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Avtomobil nomini qidiring..."
          className="w-full bg-transparent py-3 outline-none"
        />
      </div>
    </div>
  );
}