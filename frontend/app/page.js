import Link from "next/link";

import { listarLaboratorios } from "@/lib/api";

export default async function Home() {
  const laboratorios = await listarLaboratorios();

  return (
    <div>
      <div className="mb-6">
        <p className="text-sm font-bold uppercase text-blue-800">Campus Restinga</p>
        <h1 className="mt-1 text-3xl font-bold">Laboratorios</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {laboratorios.map((laboratorio) => (
          <Link
            key={laboratorio.id}
            href={`/laboratorios/${laboratorio.id}`}
            className="border border-zinc-300 bg-white p-5 hover:border-blue-800"
          >
            <h2 className="text-lg font-bold">{laboratorio.nome}</h2>
            <p className="mt-2 text-sm text-zinc-600">
              Bloco {laboratorio.bloco} - {laboratorio.capacidade} lugares
            </p>
            <span className="mt-4 inline-block text-sm font-bold text-blue-800">Ver agenda</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
