"use client";
import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import CountryCard from "@/components/CountryCard";
import Link from "next/link";

interface CountryData {
  name: { official: string; common: string };
  flags: { svg: string };
  flag: string;
  capital?: string[];
  population: number;
  region: string;
}

export default function Home() {
  const [country, setCountry] = useState<CountryData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (term: string) => {
    setLoading(true);
    setError("");
    setCountry(null);

    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL;
      const res = await fetch(`${baseUrl}/name/${term}`);
      
      if (!res.ok) {
        throw new Error("País não encontrado. Verifique a ortografia.");
      }
      
      const data = await res.json();
      setCountry(data[0]);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Ocorreu um erro inesperado.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-6 md:p-12 flex flex-col items-center pt-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="w-full max-w-2xl mb-12 text-center flex flex-col items-center">
        <h1 className="text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">
          WorldExplorer 
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-md">
          Explore o mundo. Descubra informações detalhadas sobre qualquer país em segundos.
        </p>
        
        <SearchBar onSearch={handleSearch} />
        
        <Link href="/sobre" className="mt-6 text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">
          &rarr; Conheça o projeto e o desenvolvedor
        </Link>
      </div>

      <div className="w-full max-w-4xl flex flex-col items-center justify-center min-h-[200px]">
        {loading && (
          <div className="flex flex-col items-center animate-pulse">
            <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-500 font-medium">Buscando dados...</p>
          </div>
        )}
        
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md shadow-sm">
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        )}
        
        {country && (
          <div className="animate-fade-in-up w-full flex justify-center">
            <CountryCard country={country} />
          </div>
        )}
      </div>
    </main>
  );
}