import Link from "next/link";

export default async function PaisPage({ params }: { params: Promise<{ name: string }> }) {
  const resolvedParams = await params;
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  
  const res = await fetch(`${baseUrl}/name/${resolvedParams.name}`);
  const data = await res.json();

  if (!res.ok || !data || data.length === 0) {
    return (
      <main className="min-h-screen p-8 flex flex-col items-center justify-center bg-slate-50">
        <div className="text-center bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Ops! 🗺️</h1>
          <p className="text-gray-500 mb-6">Não conseguimos localizar este país.</p>
          <Link href="/" className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition">
            Voltar para o mapa
          </Link>
        </div>
      </main>
    );
  }

  const country = data[0];
  
  const languages = country.languages 
    ? Object.values(country.languages)
    : ['N/A'];
    
  const currencies = country.currencies 
    ? Object.values(country.currencies).map((c: { name: string; symbol: string }) => `${c.name} (${c.symbol})`)
    : ['N/A'];

  return (
    <main className="min-h-screen p-6 md:p-12 bg-slate-50 text-gray-800">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center text-gray-500 hover:text-blue-600 font-medium mb-8 transition-colors group">
          <span className="transform group-hover:-translate-x-1 transition-transform mr-2">&larr;</span> 
          Nova Busca
        </Link>
        
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex flex-col lg:flex-row">
           
            <div className="lg:w-2/5 bg-gray-100">
              <img 
                src={country.flags.svg} 
                alt={`Bandeira de ${country.name.official}`} 
                className="w-full h-full object-cover min-h-[300px]"
              />
            </div>

           
            <div className="lg:w-3/5 p-8 lg:p-10">
              <div className="mb-8">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-4xl font-extrabold text-gray-900">
                    {country.name.official}
                  </h1>
                  <span className="text-4xl">{country.flag}</span>
                </div>
                <p className="text-lg text-gray-500 font-medium">Nome comum: {country.name.common}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                <div>
                  <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-1">Capital</p>
                  <p className="text-lg font-medium">{country.capital ? country.capital[0] : 'N/A'}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-1">População</p>
                  <p className="text-lg font-medium">{country.population.toLocaleString('pt-BR')} hab.</p>
                </div>

                <div>
                  <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-1">Continente / Região</p>
                  <p className="text-lg font-medium">
                    {country.region} <span className="text-gray-400 font-normal">/ {country.subregion || 'N/A'}</span>
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-1">Moeda(s)</p>
                  <p className="text-lg font-medium">{currencies.join(' • ')}</p>
                </div>

                <div className="md:col-span-2">
                  <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-2">Idiomas Oficiais</p>
                  <div className="flex flex-wrap gap-2">
                    {(languages as string[]).map((lang, index) => (
                      <span key={index} className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-md text-sm font-semibold">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-2">Fusos Horários</p>
                  <div className="flex flex-wrap gap-2">
                    {country.timezones?.map((tz: string, index: number) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-sm font-medium border border-gray-200">
                        {tz}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}