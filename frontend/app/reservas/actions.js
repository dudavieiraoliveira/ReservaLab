"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { excluirReserva, salvarReserva } from "@/lib/api";

export async function criarReserva(estadoAnterior, formData) {
  const dados = {
    laboratorio: Number(formData.get("laboratorio")),
    responsavel: formData.get("responsavel"),
    finalidade: formData.get("finalidade"),
    data: formData.get("data"),
    hora_inicio: formData.get("hora_inicio"),
    hora_fim: formData.get("hora_fim"),
  };

  const resultado = await salvarReserva(dados);
  if (!resultado.ok) {
    return { erros: resultado.dados, dados, mensagem: null };
  }

  revalidatePath(`/laboratorios/${dados.laboratorio}`);
  redirect(`/laboratorios/${dados.laboratorio}?data=${dados.data}`);
}

export async function atualizarReserva(id, estadoAnterior, formData) {
  const dados = {
    laboratorio: Number(formData.get("laboratorio")),
    responsavel: formData.get("responsavel"),
    finalidade: formData.get("finalidade"),
    data: formData.get("data"),
    hora_inicio: formData.get("hora_inicio"),
    hora_fim: formData.get("hora_fim"),
  };

  const resultado = await salvarReserva(dados, id);
  if (!resultado.ok) {
    return { erros: resultado.dados, dados, mensagem: null };
  }

  revalidatePath(`/laboratorios/${dados.laboratorio}`);
  redirect(`/laboratorios/${dados.laboratorio}?data=${dados.data}`);
}

export async function cancelarReserva(id, laboratorioId) {
  await excluirReserva(id);
  revalidatePath(`/laboratorios/${laboratorioId}`);
  redirect(`/laboratorios/${laboratorioId}`);
}
