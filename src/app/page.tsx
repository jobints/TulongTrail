import Link from "next/link";
import { ArrowRight, FileCheck2, HandCoins } from "lucide-react";
import InfoCard from "@/components/InfoCard";

export default function Home() {
  return (
    <main>
      <section className="border-b border-[var(--line)] bg-[#dfeee7]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent-dark)]">
              Stellar testnet transparency tracker
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-normal text-[var(--ink)] sm:text-5xl">
              TulongTrail
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#35433e]">
              TulongTrail helps local aid drives show where donations go. Donors send funds on
              Stellar testnet, then anyone sees donations, expenses, proof links, and remaining
              balance in one public tracker.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/donate" className="focus-ring inline-flex items-center gap-2 rounded bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-dark)]">
                Donate on testnet <ArrowRight size={16} />
              </Link>
              <Link href="/campaign" className="focus-ring inline-flex items-center gap-2 rounded border border-[var(--accent)] bg-white px-5 py-3 text-sm font-semibold text-[var(--accent-dark)] hover:bg-[#f3faf6]">
                View tracker <FileCheck2 size={16} />
              </Link>
            </div>
          </div>
          <div className="rounded-lg border border-[#bfd8ce] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <HandCoins className="text-[var(--gold)]" size={30} />
              <div>
                <p className="text-sm text-[var(--muted)]">Demo story</p>
                <p className="font-semibold text-[var(--ink)]">Pasig flood aid drive</p>
              </div>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded bg-[#f4f7f2] p-3">
                <dt className="text-[var(--muted)]">Received</dt>
                <dd className="mt-1 text-xl font-bold">1,000 XLM</dd>
              </div>
              <div className="rounded bg-[#f4f7f2] p-3">
                <dt className="text-[var(--muted)]">Food packs</dt>
                <dd className="mt-1 text-xl font-bold">600 XLM</dd>
              </div>
              <div className="rounded bg-[#f4f7f2] p-3">
                <dt className="text-[var(--muted)]">Hygiene kits</dt>
                <dd className="mt-1 text-xl font-bold">200 XLM</dd>
              </div>
              <div className="rounded bg-[#f4f7f2] p-3">
                <dt className="text-[var(--muted)]">Remaining</dt>
                <dd className="mt-1 text-xl font-bold">200 XLM</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-2">
        <InfoCard title="Problem">
          Small aid drives often lose donor trust because proof is scattered across screenshots,
          chats, and social media posts. TulongTrail puts donations, spending, and proof in one
          public page.
        </InfoCard>
        <InfoCard title="Solution">
          A campaign wallet receives native XLM on Stellar testnet while organizers record expenses
          with proof links. The tracker combines both streams into one public aid ledger.
        </InfoCard>

      </section>
    </main>
  );
}
