"use client";

import { Plus } from "lucide-react";
import { FormEvent, useState } from "react";
import { newId } from "@/lib/format";
import { saveExpense } from "@/lib/storage";
import type { Expense } from "@/lib/types";

const initial = {
  title: "",
  category: "Food packs",
  amount: "",
  proofUrl: "",
  recipientGroup: "",
  date: new Date().toISOString().slice(0, 10),
  notes: "",
};

export default function ExpenseForm({ onSaved }: { onSaved?: (expense: Expense) => void }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");

  function update(field: keyof typeof initial, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submitExpense(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!form.title.trim() || !Number(form.amount) || !form.recipientGroup.trim()) {
      setError("Title, positive amount, and recipient group are required.");
      return;
    }
    const expense: Expense = {
      id: newId("expense"),
      ...form,
      createdAt: new Date().toISOString(),
    };
    saveExpense(expense);
    onSaved?.(expense);
    setForm(initial);
  }

  return (
    <form onSubmit={submitExpense} className="rounded-lg border border-[var(--line)] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-[var(--ink)]">Record an expense</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Expense title
          <input value={form.title} onChange={(e) => update("title", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">
          Category
          <select value={form.category} onChange={(e) => update("category", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2">
            <option>Food packs</option>
            <option>Hygiene kits</option>
            <option>Medicine</option>
            <option>Transport</option>
            <option>Other</option>
          </select>
        </label>
        <label className="block text-sm font-medium">
          Amount in XLM
          <input type="number" min="0" step="0.0000001" value={form.amount} onChange={(e) => update("amount", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">
          Recipient group
          <input value={form.recipientGroup} onChange={(e) => update("recipientGroup", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">
          Proof URL
          <input type="url" value={form.proofUrl} onChange={(e) => update("proofUrl", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2" />
        </label>
        <label className="block text-sm font-medium">
          Date
          <input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2" />
        </label>
      </div>
      <label className="mt-4 block text-sm font-medium">
        Notes
        <textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} className="focus-ring mt-2 min-h-24 w-full rounded border border-[var(--line)] px-3 py-2" />
      </label>
      {error ? <p className="mt-3 text-sm text-[#a33a2b]">{error}</p> : null}
      <button type="submit" className="focus-ring mt-4 inline-flex items-center gap-2 rounded bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-dark)]">
        <Plus size={16} /> Add expense
      </button>
    </form>
  );
}
