/**
 * Single source of truth for company-facing configuration.
 * The WhatsApp number lives here and only here; every link in the app is built by `whatsappLink`.
 */
export const SITE = {
  name: "Topografia & Agrimensura",
  shortName: "TOPOGRAFIA",
  description:
    "Levantamento topográfico, agrimensura, georreferenciamento e aerolevantamento com drones. Solicite orçamento com checklist técnico e acompanhe o atendimento online.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsapp: {
    /** International format, digits only, as required by wa.me */
    number: "5533999165464",
    display: "+55 33 99916-5464",
  },
} as const;

/** Builds an official wa.me link with a correctly encoded, pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${SITE.whatsapp.number}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general: "Olá! Vim pelo site e gostaria de falar sobre um serviço de topografia/agrimensura.",
  quote: "Olá! Gostaria de solicitar um orçamento. Posso enviar os detalhes por aqui?",
  doubt: (service: string) => `Olá! Tenho uma dúvida sobre o serviço de ${service}.`,
  diagnosis: (summary: string) =>
    `Olá! Fiz o Diagnóstico Inicial do Terreno no site.\n${summary}\nGostaria de conversar com a equipe.`,
} as const;
