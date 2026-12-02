import { redirect } from "next/navigation";
import { currentStaff } from "@/lib/server/auth";
import { listCategories } from "@/lib/server/requests";
import { CategoryForm } from "./category-form";

export default async function Servicos() {
  const u = await currentStaff();
  if (u?.role !== "admin") redirect("/admin");
  const cats = listCategories();
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-semibold">Serviços</h1>
      <p className="mt-2 max-w-[64ch] text-muted">
        Ative ou desative categorias e edite os textos que aparecem no site. As perguntas de cada checklist ficam em <code className="measure text-sm">src/lib/forms/services.ts</code>, com validação no navegador e no servidor.
      </p>
      <div className="mt-8 space-y-6">
        {cats.map((c) => <CategoryForm key={c.slug} cat={c} />)}
      </div>
    </div>
  );
}
