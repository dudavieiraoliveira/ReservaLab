"use client";

export default function ErrorPage({ error, reset }) {
  return (
    <div className="border-l-4 border-red-600 bg-white p-6">
      <h1 className="text-2xl font-bold">Nao foi possivel carregar</h1>
      <p className="mt-2 text-zinc-600">Verifique se o servidor Django esta rodando em http://127.0.0.1:8000.</p>
      {error?.message && <p className="mt-2 text-sm text-red-700">{error.message}</p>}
      <button type="button" onClick={reset} className="mt-5 bg-blue-900 px-4 py-2 text-sm font-bold text-white">
        Tentar novamente
      </button>
    </div>
  );
}
