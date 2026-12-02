import type { Metadata } from "next";
import { Diagnosis } from "@/components/forms/diagnosis";
import { PageIntro } from "../page-intro";

export const metadata: Metadata = {
  title: "Diagnóstico Inicial do Terreno",
  description: "Sete perguntas para descobrir quais serviços de topografia e agrimensura vale conversar com a equipe.",
};

export default function DiagnosticoPage() {
  return (
    <>
      <PageIntro title="Diagnóstico Inicial do Terreno">
        Sete perguntas sobre o seu terreno. No fim, você vê quais serviços vale conversar com a equipe e pode transformar as respostas em uma solicitação.
      </PageIntro>
      <div className="wrap max-w-3xl py-14">
        <Diagnosis />
      </div>
    </>
  );
}
