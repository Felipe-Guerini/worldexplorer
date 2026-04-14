import Link from "next/link";

interface CountryProps {
  country: {
    name: { official: string; common: string };
    flags: { svg: string };
    flag: string;
    capital?: string[];
    population: number;
    region: string;
  };
}

export default function CountryCard({ country }: CountryProps) {
  const routeName = encodeURIComponent(country.name.common);

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-gray-100 max-w-sm w-full flex flex-col">
      <div className="h-48 w-full bg-gray-100 overflow-hidden relative">
        <img 
          src={country.flags.svg} 
          alt={`Bandeira de ${country.name.official}`} 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-bold text-gray-900 leading-tight">
            {country.name.official} {country.flag}
          </h2>
          <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ml-2">
            {country.region}
          </span>
        </div>
        
        <div className="space-y-2 mb-6 text-sm text-gray-600 flex-grow">
          <p><strong className="text-gray-900">Capital:</strong> {country.capital ? country.capital[0] : "N/A"}</p>
          <p><strong className="text-gray-900">População:</strong> {country.population.toLocaleString('pt-BR')}</p>
        </div>

        <Link 
          href={`/pais/${routeName}`} 
          className="w-full block text-center bg-gray-50 text-blue-600 font-semibold py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
        >
          Ver detalhes completos
        </Link>
      </div>
    </div>
  );
}