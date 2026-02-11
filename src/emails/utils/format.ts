
export function formatCurrency(value?: number): string {
  if (typeof value !== "number" || isNaN(value)) return "—";
  return value.toLocaleString("es-CO", { style: "currency", currency: "COP" });
}
