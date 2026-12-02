import { redirect } from "next/navigation";
import { currentStaff } from "@/lib/server/auth";
import { staffList } from "@/lib/server/requests";
import { toggleUserAction } from "@/app/admin/actions";
import { NewUserForm } from "./new-user-form";

export default async function Usuarios() {
  const me = await currentStaff();
  if (me?.role !== "admin") redirect("/admin");
  const users = staffList();
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-semibold">Equipe</h1>
      <ul className="mt-8 divide-y divide-line rounded-md border border-line bg-card">
        {users.map((u) => (
          <li key={u.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{u.name} {u.active ? "" : <span className="text-sm text-muted">(inativo)</span>}</span>
              <span className="text-sm text-muted">{u.email} · {u.role === "admin" ? "Administrador" : "Equipe"}</span>
            </span>
            {u.id !== me.id && (
              <form action={toggleUserAction}>
                <input type="hidden" name="userId" value={u.id} />
                <button className="min-h-10 rounded-md border border-line px-3 text-sm font-medium hover:border-ink">{u.active ? "Desativar" : "Reativar"}</button>
              </form>
            )}
          </li>
        ))}
      </ul>
      <h2 className="mt-12 text-xl font-semibold">Novo usuário</h2>
      <NewUserForm />
    </div>
  );
}
