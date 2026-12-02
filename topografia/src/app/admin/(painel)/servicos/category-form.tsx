"use client";

import { ActionForm } from "@/components/admin/action-form";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { categoryAction } from "@/app/admin/actions";
import type { CategoryRow } from "@/lib/server/requests";

export function CategoryForm({ cat }: { cat: CategoryRow }) {
  return (
    <ActionForm action={categoryAction} className="rounded-[4px] border border-line bg-card p-6">
      {({ pending }) => (
        <div className="space-y-4">
          <input type="hidden" name="slug" value={cat.slug} />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="measure text-sm text-muted">/solicitar/{cat.slug}</p>
            <label className="inline-flex min-h-10 items-center gap-2 font-medium">
              <input type="checkbox" name="enabled" defaultChecked={!!cat.enabled} className="size-5 accent-[var(--ink)]" /> Ativo no site
            </label>
          </div>
          <div>
            <Label htmlFor={`n-${cat.slug}`}>Nome</Label>
            <Input id={`n-${cat.slug}`} name="name" defaultValue={cat.name} className="mt-2" />
          </div>
          <div>
            <Label htmlFor={`s-${cat.slug}`}>Resumo</Label>
            <Input id={`s-${cat.slug}`} name="short" defaultValue={cat.short} className="mt-2" />
          </div>
          <div>
            <Label htmlFor={`d-${cat.slug}`}>Descrição</Label>
            <Textarea id={`d-${cat.slug}`} name="description" defaultValue={cat.description} className="mt-2" />
          </div>
          <Button type="submit" variant="outline" disabled={pending}>Salvar</Button>
        </div>
      )}
    </ActionForm>
  );
}
