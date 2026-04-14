"use client";
import { useState, FormEvent } from "react";

export default function SearchBar({ onSearch }: { onSearch: (term: string) => void }) {
  const [term, setTerm] = useState("");

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (term.trim()) {
      onSearch(term);
    }
  };

  return (
    <form 
      onSubmit={handleSearch} 
      className="flex w-full max-w-lg bg-white rounded-full shadow-lg p-1 border border-gray-100 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all"
    >
      <input
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Digite o nome do país em inglês (ex: Brazil, Japan)"
        className="flex-1 px-6 py-3 bg-transparent text-gray-700 outline-none rounded-l-full placeholder-gray-400"
        required
      />
      <button 
        type="submit" 
        className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-blue-700 hover:shadow-md transition-all active:scale-95"
      >
        Buscar
      </button>
    </form>
  );
}