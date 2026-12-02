import { cn } from "@/lib/utils";
import { statusLabel, statusClientLabel, statusTone } from "@/lib/status";

const tones = {
  new: "bg-stake/15 text-stake-deep border-stake/40",
  work: "bg-[#e6eee8] text-[#24533a] border-[#b8cdbd]",
  wait: "bg-[#fbefd6] text-warn border-[#e8cf98]",
  done: "bg-[#dfeee3] text-ok border-[#a9cfb3]",
  off: "bg-paper text-muted border-line",
};

export function StatusChip({ status, audience = "equipe", className }: { status: string; audience?: "equipe" | "cliente"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.8rem] font-medium", tones[statusTone(status)], className)}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {audience === "cliente" ? statusClientLabel(status) : statusLabel(status)}
    </span>
  );
}
