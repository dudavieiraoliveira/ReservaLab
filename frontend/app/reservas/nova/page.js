import ReservaForm from "@/components/ReservaForm";
import { listarLaboratorios } from "@/lib/api";
import { criarReserva } from "@/app/reservas/actions";

export default async function NovaReservaPage({ searchParams }) {
  const parametros = await searchParams;
  const laboratorios = await listarLaboratorios();

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-3xl font-bold">Nova reserva</h1>
      <div className="border border-zinc-300 bg-white p-5 sm:p-7">
        <ReservaForm
          laboratorios={laboratorios}
          laboratorioInicial={parametros?.laboratorio || ""}
          acao={criarReserva}
        />
      </div>
    </div>
  );
}
