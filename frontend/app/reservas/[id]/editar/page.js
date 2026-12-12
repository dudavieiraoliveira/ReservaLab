import { notFound } from "next/navigation";

import ReservaForm from "@/components/ReservaForm";
import { atualizarReserva } from "@/app/reservas/actions";
import { buscarReserva, listarLaboratorios } from "@/lib/api";

export default async function EditarReservaPage({ params }) {
  const { id } = await params;
  const [reserva, laboratorios] = await Promise.all([
    buscarReserva(id),
    listarLaboratorios(),
  ]);

  if (!reserva) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-3xl font-bold">Editar reserva</h1>
      <div className="border border-zinc-300 bg-white p-5 sm:p-7">
        <ReservaForm
          laboratorios={laboratorios}
          reserva={reserva}
          acao={atualizarReserva.bind(null, reserva.id)}
        />
      </div>
    </div>
  );
}
