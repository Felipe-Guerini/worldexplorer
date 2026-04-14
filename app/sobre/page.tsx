import Link from "next/link";

export default function SobrePage() {
  return (
    <main className="min-h-screen p-8 bg-gray-50 flex items-center justify-center text-black">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md border border-gray-100">
        <h1 className="text-2xl font-bold mb-6 text-blue-600 border-b pb-2">Sobre o Projeto</h1>
        
        <div className="space-y-3 mb-6">
          <p><strong>Nome do aluno:</strong> Felipe Guerini Gama</p>
          <p><strong>Matrícula:</strong> 241156.099.1003</p>
          <p><strong>Curso:</strong> Tecnologia em Análise e Desenvolvimento de Sistemas</p>
          <p><strong>Instituição:</strong> FAETERJ — Unidade Barra Mansa</p>
          <p><strong>Disciplina:</strong> Programação e Design para Web III</p>
        </div>

        <div className="bg-blue-50 p-4 rounded-md mb-8">
         <p className="italic text-gray-700">
          &quot;O WorldExplorer é uma aplicação web desenvolvida em Next.js para consultar e exibir dados detalhados sobre países ao redor do mundo, consumindo a RestCountries API de forma dinâmica e interativa.&quot;
      </p>
        </div>

        <Link href="/" className="text-white bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 transition w-full block text-center">
          Voltar para a Página Principal
        </Link>
      </div>
    </main>
  );
}