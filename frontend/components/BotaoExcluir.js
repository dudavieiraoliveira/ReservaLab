"use client";

import { useTransition } from "react";

export default function BotaoExcluir({ acao }) {
  const [pendente, iniciarTransicao] = useTransition();

  function excluir() {
    if (!window.confirm("Cancelar esta reserva?")) return;
    iniciarTransicao(async () => acao());
  }

  return (
    <button
      type="button"
      onClick={excluir}
      disabled={pendente}
      className="text-sm font-semibold text-red-700 hover:text-red-900 disabled:opacity-50"
    >
      {pendente ? "Cancelando..." : "Cancelar"}
    </button>
  );
}
