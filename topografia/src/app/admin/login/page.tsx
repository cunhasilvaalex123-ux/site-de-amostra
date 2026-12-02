import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentStaff, ensureBootstrapAdmin } from "@/lib/server/auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Entrar — Área da equipe", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  ensureBootstrapAdmin();
  if (await currentStaff()) redirect("/admin");
  return (
    <main id="conteudo" className="grid min-h-svh place-items-center bg-terrain px-4 py-12">
      <div className="w-full max-w-sm rounded-[4px] bg-page p-8">
        <p className="display text-2xl">TOPOGRAFIA<span className="text-stake">.</span></p>
        <h1 className="mt-6 text-2xl font-semibold">Área da equipe</h1>
        <p className="mt-1 text-sm text-muted">Acesso restrito a usuários cadastrados.</p>
        <LoginForm />
      </div>
    </main>
  );
}
