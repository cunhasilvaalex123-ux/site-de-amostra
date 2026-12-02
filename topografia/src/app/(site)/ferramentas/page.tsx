import type { Metadata } from "next";
import { AreaConverter } from "@/components/tools/area-converter";
import { LengthConverter, RectangleArea, VolumeEstimate } from "@/components/tools/tools";
import { PageIntro } from "../page-intro";

export const metadata: Metadata = {
  title: "Ferramentas",
  description: "Conversor de áreas (m², hectares, km²), conversor de medidas, área de retângulo e estimativa preliminar de volume.",
};

export default function FerramentasPage() {
  return (
    <>
      <PageIntro title="Ferramentas de medida">
        Conversões com os fatores exatos e cálculos simples para ter uma ordem de grandeza antes de falar com a equipe. Nenhum resultado aqui substitui um levantamento.
      </PageIntro>
      <div className="wrap grid gap-6 py-14 lg:grid-cols-2">
        <section aria-label="Conversor de áreas">
          <h2 className="mb-4 text-xl font-semibold">Conversor de áreas</h2>
          <AreaConverter />
        </section>
        <div className="lg:pt-11">
          <LengthConverter />
        </div>
        <RectangleArea />
        <VolumeEstimate />
      </div>
    </>
  );
}
