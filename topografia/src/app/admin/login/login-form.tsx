"use client";

import { useActionState, useState } from "react";
import { Loader2 } from "lucide-react";
import { loginAction, type FormState } from "../actions";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(loginAction, {});
  // controlled, so a failed attempt keeps the e-mail (React resets uncontrolled fields after an action)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <form action={action} className="mt-8 space-y-5">
      <div>
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" spellCheck={false} required className="mt-2" aria-invalid={state.message ? true : undefined} />
      </div>
      <div>
        <Label htmlFor="password">Senha</Label>
        <Input id="password" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required className="mt-2" aria-invalid={state.message ? true : undefined} aria-describedby={state.message ? "login-err" : undefined} />
      </div>
      {state.message && <p id="login-err" role="alert" className="text-sm font-medium text-danger">{state.message}</p>}
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending && <Loader2 className="animate-spin" />} Entrar
      </Button>
    </form>
  );
}
