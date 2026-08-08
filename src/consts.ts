// Datos de contacto reales tomados del sitio actual (biodestinotravel.systeme.io).
// El número de WhatsApp queda como placeholder reemplazable por el cliente.
export const SITE_NAME = "Biodestinos";
export const SITE_TAGLINE = "La verdadera naturaleza de viajar";
export const SITE_URL = "https://biodestinos.com";
export const DEFAULT_OG_IMAGE = "/og-image.jpg";

export const WHATSAPP_NUMBER = "573162296735";
export const CONTACT_EMAIL = "biodestinotravel@gmail.com";
export const RNT_NUMBER = "155325";
export const RNT_URL = "https://rnt.confecamaras.co/establecimientos";

// Zona de operación para SEO local: la empresa opera desde Palmira, Valle del Cauca,
// pero busca posicionarse a nivel nacional, con foco en las principales ciudades emisoras.
export const AREA_SERVED = ["Bogotá", "Cali", "Palmira", "Ibagué", "Pereira", "Valle del Cauca", "Colombia"];
export const BUSINESS_CITY = "Palmira";
export const BUSINESS_REGION = "Valle del Cauca";
export const MAPS_URL = "https://maps.app.goo.gl/9U46vD9ZdptyY75N6";
export const GEO_LAT = 3.5307632;
export const GEO_LNG = -76.2963095;

export const SOCIAL_LINKS = {
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  instagram: "https://www.instagram.com/biodestinos",
  facebook: "https://www.facebook.com/share/186JcUbKhM/?mibextid=wwXIfr",
};

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Experiencias", href: "/experiencias", icon: "compass" as const },
  { label: "Aprende con Biodestinos", href: "/aprende", icon: "binoculars" as const },
  { label: "Contacto", href: "/contacto", icon: "chat-bubble" as const },
];

export const REGION_LABELS: Record<string, string> = {
  pacifico: "Pacífico",
  amazonas: "Amazonas",
  caribe: "Caribe",
};
