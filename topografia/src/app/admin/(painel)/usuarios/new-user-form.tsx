"use client";

import { ActionForm, FieldError } from "@/components/admin/action-form";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { createUserAction } from "@/app/admin/actions";

export function NewUserForm() {
  return (
    <ActionForm action={createUserAction} className="mt-4 grid gap-4 rounded-[4px] border border-line bg-card p-6 sm:grid-cols-2" resetOnSuccess>
      {({ pending, state }) => (
        <>
          <div>
            <Label htmlFor="un">Nome</Label>
            <Input id="un" name="name" className="mt-2" />
            <FieldError state={state} name="name" />
          </div>
          <div>
            <Label htmlFor="ue">E-mail</Label>
            <Input id="ue" name="email" type="email" className="mt-2" />
            <FieldError state={state} name="email" />
          </div>
          <div>
            <Label htmlFor="up">Senha inicial (10+ caracteres)</Label>
            <Input id="up" name="password" type="password" autoComplete="new-password" className="mt-2" />
            <FieldError state={state} name="password" />
          </div>
          <div>
            <Label htmlFor="ur">Perfil</Label>
            <Select id="ur" name="role" className="mt-2">
              <option value="staff">Equipe</option>
              <option value="admin">Administrador</option>
            </Select>
          </div>
          <Button type="submit" disabled={pending} className="sm:col-span-2 sm:justify-self-start">Criar usuário</Button>
        </>
      )}
    </ActionForm>
  );
}
