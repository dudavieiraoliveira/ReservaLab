export function formatarData(valor) {
  if (!valor) return "";
  return new Intl.DateTimeFormat("pt-BR").format(new Date(`${valor}T12:00:00`));
}

export function formatarHora(valor) {
  if (!valor) return "";
  return String(valor).slice(0, 5);
}
