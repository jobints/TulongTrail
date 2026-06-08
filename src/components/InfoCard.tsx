import type { ReactNode } from "react";

export default function InfoCard({
  title,
  children,
  tone = "default",
}: {
  title: string;
  children: ReactNode;
  tone?: "default" | "warning" | "success";
}) {
  const toneClass =
    tone === "warning"
      ? "border-[#e0b850] bg-[#fff8df]"
      : tone === "success"
        ? "border-[#9bc9b8] bg-[#edf8f3]"
        : "border-[var(--line)] bg-white";

  return (
    <section className={`rounded-lg border p-4 shadow-sm ${toneClass}`}>
      <h2 className="text-base font-semibold text-[var(--ink)]">{title}</h2>
      <div className="mt-2 text-sm leading-6 text-[var(--muted)]">{children}</div>
    </section>
  );
}
