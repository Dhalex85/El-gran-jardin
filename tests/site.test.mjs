import test from "node:test";
import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { site, whatsappLink } from "../src/config/site.ts";
import { formatQuoteMessage } from "../src/lib/quote.ts";

test("WhatsApp conserva el mensaje y utiliza el número configurado", () => {
  const message = "Hola, cotización para XV años\nInvitados: 120";
  const url = new URL(whatsappLink(message));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/" + site.whatsapp.replace(/\D/g, ""));
  assert.equal(url.searchParams.get("text"), message);
});

test("Las fotografías y el logotipo configurados existen", async () => {
  const paths = [site.logo, site.heroMobile, site.intro.src, ...site.hero.map(p => p.src),
    ...site.events.map(p => p.image), ...site.gallery.map(p => p.src)];
  for (const path of new Set(paths)) {
    await access(fileURLToPath(new URL("../public" + path, import.meta.url)));
  }
});

test("La solicitud conserva los datos y admite fecha y paquete por definir", () => {
  const message = formatQuoteMessage(site.name, {
    name: "  Prueba  ", phone: "0000000000", event: "Bodas", date: "",
    guests: "120", package: "", comments: "Montaje al aire libre"
  });
  assert.match(message, /Nombre: Prueba\nTeléfono: 0000000000\nEvento: Bodas/);
  assert.match(message, /Fecha tentativa: Por definir\nInvitados: 120\nPaquete: Por definir/);
  assert.equal(new URL(whatsappLink(message)).searchParams.get("text"), message);
});
