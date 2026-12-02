import Hero from "@/components/site/hero";
import { FieldVideo } from "@/components/site/field-video";
import { ScrollSequence } from "@/components/site/scroll-sequence";
import { ReliefSection } from "@/components/site/relief-section";
import { ServicesLedger, type ServiceItem } from "@/components/site/services-ledger";
import { Applications, Areas, Contact, HowItWorks, ToolsStrip } from "@/components/site/sections";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { enabledCategories } from "@/lib/server/requests";

export const dynamic = "force-dynamic";

const SERVICE_IMAGES: Record<string, string> = {
  topografia: "/frames/frame-0018.webp",
  agrimensura: "/images/stills/marco.webp",
  aerolevantamento: "/frames/frame-0003.webp",
  "modelagem-volumes": "/frames/frame-0041.webp",
  "monitoramento-obras": "/images/stills/obra.webp",
  "nao-sei": "/images/stills/gnss.webp",
};

export default function Home() {
  // Names and texts come from the database, so the team can edit them in the admin panel.
  const services: ServiceItem[] = enabledCategories().map((c) => ({
    slug: c.slug,
    name: c.name,
    short: c.short,
    description: c.description,
    image: SERVICE_IMAGES[c.slug] ?? "/frames/frame-0018.webp",
  }));

  return (
    <>
      <SiteHeader mode="landing" />
      <Hero />
      <main id="conteudo">
        <FieldVideo />
        <ServicesLedger services={services} />
        <ScrollSequence />
        <ReliefSection />
        <Applications />
        <Areas />
        <ToolsStrip />
        <HowItWorks />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
