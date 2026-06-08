import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import InfoCard from "@/components/InfoCard";

const steps = [
  "Connect donor wallet.",
  "Send small testnet XLM amount.",
  "Open tracker.",
  "Add expense.",
  "Show remaining balance.",
  "Open transaction link on Stellar Expert testnet.",
];

export default function DemoPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <section className="rounded-lg border border-[var(--line)] bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
          Financial Inclusion & Everyday Payments
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--ink)]">Judging pitch</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[var(--muted)]">
          Built with Stellar testnet payments and public transaction history, TulongTrail turns
          barangay donation drives into transparent, verifiable aid trackers.
        </p>
      </section>
      <div className="mt-5 grid gap-5 md:grid-cols-[1fr_1fr]">
        <InfoCard title="Demo story">
          After a flood in Pasig, volunteers launch a barangay aid campaign. Donors send testnet
          XLM. The tracker shows 1,000 XLM received, 600 XLM spent on food packs, 200 XLM spent on
          hygiene kits, and 200 XLM remaining.
        </InfoCard>
        <InfoCard title="Why Stellar">
          Stellar makes the money trail public, fast, and cheap to inspect. Horizon gives the app
          payment history without a database, and Freighter keeps donor signing self-custodial.
        </InfoCard>
      </div>
      <section className="mt-5 rounded-lg border border-[var(--line)] bg-white p-5 shadow-sm">
        <h2 className="text-xl font-bold text-[var(--ink)]">Demo guide</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {steps.map((step) => (
            <li key={step} className="flex items-center gap-3 rounded border border-[var(--line)] p-3 text-sm">
              <CheckCircle2 size={18} className="text-[var(--accent)]" />
              {step}
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/organizer" className="focus-ring inline-flex items-center gap-2 rounded bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-dark)]">
            Setup campaign <ArrowRight size={16} />
          </Link>
          <Link href="/donate" className="focus-ring inline-flex items-center gap-2 rounded border border-[var(--line)] bg-white px-4 py-2 text-sm font-semibold hover:bg-[#eef4f1]">
            Donor flow <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
