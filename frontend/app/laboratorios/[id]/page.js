import Link from "next/link";
import Form from "next/form";
import { notFound } from "next/navigation";

import BotaoExcluir from "@/components/BotaoExcluir";
import { buscarLaboratorio, listarReservas } from "@/lib/api";
import { formatarData, formatarHora } from "@/lib/formatos";
import { cancelarReserva } from "@/app/reservas/actions";

export default async function AgendaPage({ params, searchParams }) {
  const { id } = await params;
  const filtros = await searchParams;
  const data = filtros?.data || "";

  const laboratorio = await buscarLaboratorio(id);
  if (!laboratorio) notFound();

  const [reservas] = await Promise.all([
    listarReservas({ laboratorio: id, data }),
  ]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-blue-800">Bloco {laboratorio.bloco}</p>
          <h1 className="text-3xl font-bold">{laboratorio.nome}</h1>
          <p className="mt-1 text-sm text-zinc-600">Capacidade: {laboratorio.capacidade} pessoas</p>
        </div>
        <Link href={`/reservas/nova?laboratorio=${id}`} className="bg-blue-900 px-4 py-2 text-sm font-bold text-white">
          Nova reserva
        </Link>
      </div>

      <Form action={`/laboratorios/${id}`} className="mb-6 flex items-end gap-3 border-y border-zinc-300 py-4">
        <div>
          <label htmlFor="data" className="mb-1 block text-sm font-semibold">Filtrar por data</label>
          <input id="data" name="data" type="date" defaultValue={data} className="border border-zinc-300 bg-white px-3 py-2" />
        </div>
        <button type="submit" className="border border-blue-900 px-4 py-2 text-sm font-bold text-blue-900">Filtrar</button>
        {data && <Link href={`/laboratorios/${id}`} className="px-2 py-2 text-sm text-zinc-600">Limpar</Link>}
      </Form>

      {reservas.length === 0 ? (
        <p className="border border-zinc-300 bg-white p-6 text-zinc-600">Nenhuma reserva encontrada.</p>
      ) : (
        <div className="divide-y divide-zinc-200 border border-zinc-300 bg-white">
          {reservas.map((reserva) => (
            <article key={reserva.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-bold">{reserva.responsavel}</p>
                <p className="text-sm text-zinc-600">{reserva.finalidade}</p>
                <p className="mt-1 text-sm">{formatarData(reserva.data)} - {formatarHora(reserva.hora_inicio)} as {formatarHora(reserva.hora_fim)}</p>
              </div>
              <div className="flex gap-4">
                <Link href={`/reservas/${reserva.id}/editar`} className="text-sm font-bold text-blue-800">Editar</Link>
                <BotaoExcluir acao={cancelarReserva.bind(null, reserva.id, id)} />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
