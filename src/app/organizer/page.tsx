"use client";

import { Save, Trash2 } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseTable from "@/components/ExpenseTable";
import InfoCard from "@/components/InfoCard";
import { newId } from "@/lib/format";
import { clearDemoData, deleteExpense, getCampaign, getExpenses, saveCampaign } from "@/lib/storage";
import { isValidPublicKey } from "@/lib/stellar";
import type { Campaign, CampaignStatus, Expense } from "@/lib/types";

const blankCampaign = {
  title: "Pasig Flood Relief Transparency Drive",
  location: "Pasig City",
  cause: "Flood response food packs and hygiene kits",
  targetAmount: "1000",
  campaignWallet: process.env.NEXT_PUBLIC_CAMPAIGN_WALLET || "",
  description: "Barangay volunteers are tracking donations, spending, proof links, and remaining aid funds.",
  startDate: new Date().toISOString().slice(0, 10),
  status: "active" as CampaignStatus,
};

export default function OrganizerPage() {
  const [form, setForm] = useState(blankCampaign);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = getCampaign();
    if (saved) setForm({ ...saved });
    setExpenses(getExpenses());
  }, []);

  function update(field: keyof typeof blankCampaign, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submitCampaign(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");
    if (!form.title.trim() || !form.location.trim() || !form.cause.trim()) {
      setError("Title, location, and cause are required.");
      return;
    }
    if (!isValidPublicKey(form.campaignWallet)) {
      setError("Enter a valid Stellar public key for the campaign wallet.");
      return;
    }
    const existing = getCampaign();
    const campaign: Campaign = {
      id: existing?.id || newId("campaign"),
      ...form,
      status: form.status as CampaignStatus,
      createdAt: existing?.createdAt || new Date().toISOString(),
    };
    saveCampaign(campaign);
    setMessage("Campaign saved locally.");
  }

  function refreshExpenses() {
    setExpenses(getExpenses());
  }

  function removeExpense(expenseId: string) {
    deleteExpense(expenseId);
    refreshExpenses();
  }

  function resetLocalData() {
    clearDemoData();
    setForm(blankCampaign);
    setExpenses([]);
    setMessage("Local campaign and expenses cleared.");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <InfoCard title="Organizer setup" tone="warning">
        Save one MVP campaign and local expense records in this browser. Use a public testnet
        campaign wallet only. Do not paste a secret key.
      </InfoCard>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <form onSubmit={submitCampaign} className="rounded-lg border border-[var(--line)] bg-white p-5 shadow-sm">
          <h1 className="text-xl font-bold text-[var(--ink)]">Campaign details</h1>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Campaign title
              <input value={form.title} onChange={(e) => update("title", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">
              Location
              <input value={form.location} onChange={(e) => update("location", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">
              Cause
              <input value={form.cause} onChange={(e) => update("cause", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">
              Target amount
              <input type="number" min="0" value={form.targetAmount} onChange={(e) => update("targetAmount", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2" />
            </label>
            <label className="block text-sm font-medium sm:col-span-2">
              Campaign wallet public key
              <input value={form.campaignWallet} onChange={(e) => update("campaignWallet", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2 font-mono text-sm" />
            </label>
            <label className="block text-sm font-medium">
              Start date
              <input type="date" value={form.startDate} onChange={(e) => update("startDate", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">
              Status
              <select value={form.status} onChange={(e) => update("status", e.target.value)} className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2">
                <option value="draft">Draft</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="completed">Completed</option>
              </select>
            </label>
          </div>
          <label className="mt-4 block text-sm font-medium">
            Short description
            <textarea value={form.description} onChange={(e) => update("description", e.target.value)} className="focus-ring mt-2 min-h-24 w-full rounded border border-[var(--line)] px-3 py-2" />
          </label>
          {error ? <p className="mt-3 text-sm text-[#a33a2b]">{error}</p> : null}
          {message ? <p className="mt-3 text-sm text-[var(--accent-dark)]">{message}</p> : null}
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="submit" className="focus-ring inline-flex items-center gap-2 rounded bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-dark)]">
              <Save size={16} /> Save campaign
            </button>
            <button type="button" onClick={resetLocalData} className="focus-ring inline-flex items-center gap-2 rounded border border-[var(--line)] px-4 py-2 text-sm font-semibold hover:bg-[#eef4f1]">
              <Trash2 size={16} /> Clear local data
            </button>
          </div>
        </form>
        <ExpenseForm onSaved={refreshExpenses} />
      </div>
      <h2 className="mt-8 text-xl font-bold text-[var(--ink)]">Saved expenses</h2>
      <div className="mt-3">
        <ExpenseTable expenses={expenses} onDelete={removeExpense} />
      </div>
    </main>
  );
}
