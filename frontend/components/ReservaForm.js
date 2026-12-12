"use client";

import { useActionState } from "react";

export default function ReservaForm({ laboratorios, laboratorioInicial, acao, reserva }) {
  const [estado, executar, pendente] = useActionState(acao, {
    erros: {},
    dados: reserva || {},
  });

  const dados = estado.dados || reserva || {};
  const erros = estado.erros || {};

  function erro(campo) {
    return erros[campo]?.map?.((texto, indice) => (
      <span key={indice} className="block text-sm text-red-700">
        {texto}
      </span>
    ));
  }

  return (
    <form action={executar} className="space-y-5">
      {erros.non_field_errors && (
        <div className="border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">
          {erro("non_field_errors")}
        </div>
      )}

      <div>
        <label className="mb-1 block text-sm font-semibold" htmlFor="laboratorio">Laboratorio</label>
        <select id="laboratorio" name="laboratorio" defaultValue={dados.laboratorio || laboratorioInicial || ""} required className="w-full border border-zinc-300 bg-white px-3 py-2">
          <option value="" disabled>Selecione</option>
          {laboratorios.map((laboratorio) => (
            <option key={laboratorio.id} value={laboratorio.id}>{laboratorio.nome} - Bloco {laboratorio.bloco}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-semibold" htmlFor="responsavel">Responsavel</label>
        <input id="responsavel" name="responsavel" defaultValue={dados.responsavel || ""} required className="w-full border border-zinc-300 px-3 py-2" />
        {erro("responsavel")}
      </div>

      <div>
        <label className="mb-1 block text-sm font-semibold" htmlFor="finalidade">Finalidade</label>
        <input id="finalidade" name="finalidade" defaultValue={dados.finalidade || ""} required className="w-full border border-zinc-300 px-3 py-2" />
        {erro("finalidade")}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-semibold" htmlFor="data">Data</label>
          <input id="data" type="date" name="data" defaultValue={dados.data || ""} required className="w-full border border-zinc-300 px-3 py-2" />
          {erro("data")}
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold" htmlFor="hora_inicio">Inicio</label>
          <input id="hora_inicio" type="time" name="hora_inicio" defaultValue={dados.hora_inicio?.slice(0, 5) || ""} required className="w-full border border-zinc-300 px-3 py-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold" htmlFor="hora_fim">Fim</label>
          <input id="hora_fim" type="time" name="hora_fim" defaultValue={dados.hora_fim?.slice(0, 5) || ""} required className="w-full border border-zinc-300 px-3 py-2" />
          {erro("hora_fim")}
        </div>
      </div>

      <button type="submit" disabled={pendente} className="bg-blue-900 px-5 py-2.5 font-semibold text-white hover:bg-blue-800 disabled:opacity-50">
        {pendente ? "Salvando..." : "Salvar reserva"}
      </button>
    </form>
  );
}
