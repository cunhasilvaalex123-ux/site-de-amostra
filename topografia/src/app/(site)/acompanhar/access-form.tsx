"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export function AccessForm({ initialProtocol = "" }: { initialProtocol?: string }) {
  const router = useRouter();
  const [protocolo, setProtocolo] = useState(initialProtocol);
  const [codigo, setCodigo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <form
      noValidate
      className="space-y-6"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!protocolo.trim() || !codigo.trim()) {
          setError("Preencha o protocolo e o código de acesso.");
          return;
        }
        setBusy(true);
        setError(null);
        try {
          const res = await fetch("/api/acompanhar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ protocolo, codigo }) });
          const data = (await res.json()) as { ok: boolean; message?: string; protocol?: string };
          if (!data.ok) setError(data.message ?? "Não foi possível entrar.");
          else router.push(`/acompanhar/${data.protocol}`);
        } catch {
          setError("Sem conexão com o servidor. Tente novamente.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <div>
        <Label htmlFor="protocolo">Protocolo</Label>
        <Input id="protocolo" value={protocolo} onChange={(e) => setProtocolo(e.target.value.toUpperCase())} placeholder="TA-2026-XXXXXX…" autoComplete="off" spellCheck={false} className="measure mt-2" aria-invalid={error ? true : undefined} />
      </div>
      <div>
        <Label htmlFor="codigo">Código de acesso</Label>
        <p className="mt-1 text-sm text-muted">Exibido na tela de confirmação, logo depois do envio.</p>
        <Input id="codigo" value={codigo} onChange={(e) => setCodigo(e.target.value.toUpperCase())} placeholder="XXXXX-XXXXX…" autoComplete="off" spellCheck={false} className="measure mt-2" aria-invalid={error ? true : undefined} aria-describedby={error ? "access-err" : undefined} />
      </div>
      {error && <p id="access-err" role="alert" className="font-medium text-danger">{error}</p>}
      <Button type="submit" size="lg" disabled={busy} className="w-full sm:w-auto">
        {busy && <Loader2 className="animate-spin" />} Ver minha solicitação
      </Button>
    </form>
  );
}
