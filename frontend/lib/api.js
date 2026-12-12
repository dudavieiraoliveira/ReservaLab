const API_URL = process.env.API_URL || "http://127.0.0.1:8000/api";

async function solicitar(caminho, opcoes = {}) {
  const resposta = await fetch(`${API_URL}${caminho}`, {
    cache: "no-store",
    ...opcoes,
  });

  if (!resposta.ok && resposta.status !== 400) {
    throw new Error(`Erro na API (${resposta.status})`);
  }

  return resposta;
}

export async function listarLaboratorios() {
  const resposta = await solicitar("/laboratorios/");
  return resposta.json();
}

export async function buscarLaboratorio(id) {
  const resposta = await solicitar(`/laboratorios/${id}/`);
  if (resposta.status === 404) return null;
  return resposta.json();
}

export async function listarReservas({ laboratorio, data } = {}) {
  const parametros = new URLSearchParams();
  if (laboratorio) parametros.set("laboratorio", laboratorio);
  if (data) parametros.set("data", data);
  const resposta = await solicitar(`/reservas/?${parametros.toString()}`);
  return resposta.json();
}

export async function buscarReserva(id) {
  const resposta = await solicitar(`/reservas/${id}/`);
  if (resposta.status === 404) return null;
  return resposta.json();
}

export async function salvarReserva(dados, id) {
  const resposta = await solicitar(id ? `/reservas/${id}/` : "/reservas/", {
    method: id ? "PUT" : "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });

  return { ok: resposta.ok, dados: await resposta.json() };
}

export async function excluirReserva(id) {
  const resposta = await solicitar(`/reservas/${id}/`, { method: "DELETE" });
  return resposta.ok;
}
