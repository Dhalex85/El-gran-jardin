// Personaliza aquí los datos comerciales antes de publicar.
export const site = {
  name: "Gran Jardín",
  subtitle: "Eventos & Celebraciones",
  logo: "/brand.svg",
  colors: { charcoal: "#171717", champagne: "#C5A46D", cream: "#F8F6F1", stone: "#77736D" },
  whatsapp: "", // Código de país y número, solo dígitos. Vacío abre el selector de WhatsApp.
  phone: "",
  address: "Camino del Encino 120, Metepec, Estado de México",
  mapQuery: "Metepec, Estado de México",
  mapEmbedUrl: "", // URL de inserción de Google Maps. Vacía usa mapQuery.
  locationNote: "Ubicación ilustrativa para esta demostración.",
  social: { instagram: "", facebook: "" },
  capacity: 300,
  heroKicker: "Salón de eventos · Metepec",
  heroTitle: ["Celebra entre", "jardines."],
  heroDescription: "Un jardín para bodas, XV años y celebraciones que merecen quedarse en la memoria.",
  heroMobile: "/images/portada-vertical.webp",
  hero: [
    { src: "/images/portada-atardecer.webp", alt: "Mesas de celebración bajo guirnaldas iluminadas al atardecer", caption: "Celebraciones al aire libre" },
    { src: "/images/garden-evening.webp", alt: "Patio de recepción iluminado con luces cálidas", caption: "Recepciones bajo las luces" },
    { src: "/images/jardin-atardecer.webp", alt: "Mesa floral en un jardín al atardecer", caption: "Mesas al atardecer" }
  ],
  intro: { src: "/images/patio-dorado.webp", alt: "Montaje floral iluminado por el sol en un patio", caption: "El patio al atardecer" },
  introduction: [
    "Entre jardines, luz cálida y detalles cuidadosamente elegidos, Gran Jardín ofrece el entorno ideal para reunir a quienes más quieres.",
    "Desde una ceremonia al aire libre hasta una recepción bajo las luces, cada celebración encuentra aquí su propio carácter."
  ],
  events: [
    { title: "Bodas", image: "/images/ceremonia-jardin.webp", description: "Ceremonias entre flores y recepciones bajo las luces." },
    { title: "XV años", image: "/images/xv-anos.webp", description: "Una noche especial para celebrar cada detalle." },
    { title: "Graduaciones", image: "/images/graduados.webp", description: "Celebren juntos el cierre de una gran etapa." },
    { title: "Celebraciones familiares", image: "/images/recepcion.webp", description: "Bautizos, aniversarios y encuentros en familia." },
    { title: "Eventos empresariales", image: "/images/jardin.webp", description: "Un entorno distinguido para cenas y encuentros de empresa." }
  ],
  gallery: [
    { src: "/images/mesa-bajo-arboles.webp", alt: "Mesa larga iluminada entre árboles", caption: "La mesa en el jardín" },
    { src: "/images/garden-evening.webp", alt: "Patio iluminado durante una recepción nocturna", caption: "La noche en el patio" },
    { src: "/images/luces-colgantes.webp", alt: "Lámparas y mesas de recepción iluminadas al atardecer", caption: "Luz de celebración" },
    { src: "/images/fiesta.webp", alt: "Ceremonia entre columnas y vegetación", caption: "Ceremonias al aire libre" },
    { src: "/images/hero.webp", alt: "Ramo de novia iluminado por el sol", caption: "Detalles de boda" },
    { src: "/images/portada-jardin.webp", alt: "Mesa de celebración en un jardín con guirnaldas", caption: "Mesas entre jardines" }
  ],
  facilities: ["Jardín para ceremonias", "Salón techado", "Pista de baile", "Estacionamiento", "Área de cocina", "Sanitarios", "Iluminación ambiental"],
  packages: [
    { name: "Esencial", description: "Los elementos indispensables para reunir a tus invitados.", features: ["Uso del espacio", "Mesas y sillas", "Iluminación básica"] },
    { name: "Celebración", description: "Una puesta en escena cálida y cuidada.", features: ["Uso del espacio", "Mobiliario", "Decoración básica", "Iluminación ambiental"] },
    { name: "Experiencia Premium", description: "Una celebración con atención a cada detalle.", features: ["Uso del espacio", "Mobiliario premium", "Decoración especial", "Iluminación personalizada", "Coordinación del evento"] }
  ],
  faq: [
    { question: "¿Cuántos invitados puedo considerar?", answer: "El espacio admite hasta 300 invitados. La distribución final depende del montaje que elijas." },
    { question: "¿Hay una alternativa si llueve?", answer: "Contamos con un salón techado. Al solicitar tu cotización puedes consultar cómo adaptar el montaje a tu fecha." },
    { question: "¿Puedo personalizar la decoración?", answer: "Sí. Comparte tu idea en la solicitud para conversar sobre decoración, iluminación y coordinación." },
    { question: "¿Cómo consulto una fecha disponible?", answer: "Envía tu fecha tentativa por WhatsApp desde el cotizador. La disponibilidad se confirmará directamente contigo." }
  ],
  description: "Un jardín para bodas, XV años y celebraciones especiales en Metepec, Estado de México."
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
