import { CircleDollarSign, ReceiptText, WalletCards } from "lucide-react";
import { formatXlm, toNumber } from "@/lib/format";
import type { Donation, Expense } from "@/lib/types";

export default function TrackerSummary({
  donations,
  expenses,
}: {
  donations: Donation[];
  expenses: Expense[];
}) {
  const totalReceived = donations.reduce((sum, donation) => sum + toNumber(donation.amount), 0);
  const totalExpenses = expenses.reduce((sum, expense) => sum + toNumber(expense.amount), 0);
  const remaining = totalReceived - totalExpenses;
  const cards = [
    { label: "Total received", value: formatXlm(totalReceived), icon: CircleDollarSign },
    { label: "Total expenses", value: formatXlm(totalExpenses), icon: ReceiptText },
    { label: "Remaining balance", value: formatXlm(remaining), icon: WalletCards },
  ];

  return (
    <section className="grid gap-3 sm:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className="rounded-lg border border-[var(--line)] bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm text-[var(--muted)]">{card.label}</p>
              <Icon size={18} className="text-[var(--accent)]" />
            </div>
            <p className="mt-3 text-2xl font-bold text-[var(--ink)]">{card.value}</p>
          </div>
        );
      })}
    </section>
  );
}
