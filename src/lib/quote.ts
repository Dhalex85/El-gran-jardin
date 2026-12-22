export type QuoteDetails = {
  name: string;
  phone: string;
  event: string;
  date: string;
  guests: string;
  package: string;
  comments: string;
};

export function formatQuoteMessage(venue: string, quote: QuoteDetails) {
  return [
    `Hola, me gustaría cotizar un evento en ${venue}.`,
    `Nombre: ${quote.name.trim()}`,
    `Teléfono: ${quote.phone}`,
    `Evento: ${quote.event}`,
    `Fecha tentativa: ${quote.date || "Por definir"}`,
    `Invitados: ${quote.guests}`,
    `Paquete: ${quote.package || "Por definir"}`,
    `Comentarios: ${quote.comments.trim() || "Sin comentarios"}`
  ].join("\n");
}
