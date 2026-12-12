import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-12 text-center">
      <h1 className="text-3xl font-bold">Pagina nao encontrada</h1>
      <p className="mt-2 text-zinc-600">O laboratorio ou reserva solicitado nao existe.</p>
      <Link href="/" className="mt-5 inline-block text-sm font-bold text-blue-800">Voltar ao inicio</Link>
    </div>
  );
}
