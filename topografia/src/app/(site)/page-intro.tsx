export function PageIntro({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="border-b border-line bg-paper">
      <div className="wrap py-14 sm:py-20">
        <h1 className="display max-w-[20ch] text-[clamp(2.4rem,6vw,4.8rem)]">{title}</h1>
        {children && <div className="mt-5 max-w-[60ch] text-[1.05rem] leading-relaxed text-ink-soft">{children}</div>}
      </div>
    </div>
  );
}
