"use client";

import { useActionState, useEffect, useRef } from "react";
import type { FormState } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

type Action = (prev: FormState, form: FormData) => Promise<FormState>;

/**
 * Wraps a server action: shows the result next to the form, exposes field errors via
 * data-error attributes and resets the form after a success when asked.
 */
export function ActionForm({
  action,
  children,
  className,
  resetOnSuccess,
}: {
  action: Action;
  children: (s: { pending: boolean; state: FormState }) => React.ReactNode;
  className?: string;
  resetOnSuccess?: boolean;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(action, {});
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.ok && resetOnSuccess) ref.current?.reset();
  }, [state, resetOnSuccess]);
  return (
    <form ref={ref} action={formAction} className={className} noValidate>
      {children({ pending, state })}
      {state.message && (
        <p role={state.ok ? "status" : "alert"} className={cn("mt-3 text-sm font-medium", state.ok ? "text-ok" : "text-danger")}>
          {state.message}
        </p>
      )}
    </form>
  );
}

export function FieldError({ state, name }: { state: FormState; name: string }) {
  const e = state.fields?.[name];
  return e ? <p className="mt-1.5 text-sm font-medium text-danger">{e}</p> : null;
}
