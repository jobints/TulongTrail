"use client";

import { ExternalLink, Trash2 } from "lucide-react";
import { formatDate, formatXlm } from "@/lib/format";
import type { Expense } from "@/lib/types";

export default function ExpenseTable({
  expenses,
  onDelete,
}: {
  expenses: Expense[];
  onDelete?: (expenseId: string) => void;
}) {
  if (!expenses.length) {
    return (
      <div className="rounded-lg border border-dashed border-[var(--line)] bg-white p-5 text-sm text-[var(--muted)]">
        No expense records yet. Add proof links as spending happens.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[var(--line)] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#eef4f1] text-xs uppercase text-[var(--muted)]">
            <tr>
              <th className="px-4 py-3">Expense</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Recipient</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Proof</th>
              {onDelete ? <th className="px-4 py-3">Action</th> : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--line)]">
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td className="px-4 py-3">
                  <p className="font-semibold text-[var(--ink)]">{expense.title}</p>
                  {expense.notes ? <p className="mt-1 max-w-xs text-xs text-[var(--muted)]">{expense.notes}</p> : null}
                </td>
                <td className="px-4 py-3">{expense.category}</td>
                <td className="px-4 py-3 font-semibold">{formatXlm(expense.amount)}</td>
                <td className="px-4 py-3">{expense.recipientGroup}</td>
                <td className="px-4 py-3 text-[var(--muted)]">{formatDate(expense.date)}</td>
                <td className="px-4 py-3">
                  {expense.proofUrl ? (
                    <a
                      href={expense.proofUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent-dark)] hover:underline"
                    >
                      Proof <ExternalLink size={13} />
                    </a>
                  ) : (
                    <span className="text-[var(--muted)]">None</span>
                  )}
                </td>
                {onDelete ? (
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => onDelete(expense.id)}
                      title="Delete expense"
                      className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded border border-[var(--line)] text-[#9b2c2c] hover:bg-[#fff0f0]"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
