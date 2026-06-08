"use client";

import { RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import CampaignCard from "@/components/CampaignCard";
import DonationTable from "@/components/DonationTable";
import ExpenseTable from "@/components/ExpenseTable";
import InfoCard from "@/components/InfoCard";
import TrackerSummary from "@/components/TrackerSummary";
import { getExpenses, getCampaign } from "@/lib/storage";
import { getIncomingPaymentsForCampaign, isValidPublicKey } from "@/lib/stellar";
import type { Campaign, Donation, Expense } from "@/lib/types";

function envCampaign(): Campaign | null {
  const wallet = process.env.NEXT_PUBLIC_CAMPAIGN_WALLET || "";
  if (!wallet) return null;
  return {
    id: "env-campaign",
    title: "TulongTrail Campaign",
    location: "Barangay aid drive",
    cause: "Community relief",
    targetAmount: "1000",
    campaignWallet: wallet,
    description: "Environment-configured campaign wallet for the public tracker.",
    startDate: new Date().toISOString().slice(0, 10),
    status: "active",
    createdAt: new Date().toISOString(),
  };
}

export default function CampaignPage() {
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadDonations(activeCampaign: Campaign | null) {
    setError("");
    if (!activeCampaign?.campaignWallet || !isValidPublicKey(activeCampaign.campaignWallet)) return;
    setLoading(true);
    try {
      const records = await getIncomingPaymentsForCampaign(activeCampaign.campaignWallet);
      setDonations(records);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not fetch Stellar payments.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const activeCampaign = getCampaign() || envCampaign();
    setCampaign(activeCampaign);
    setExpenses(getExpenses());
    void loadDonations(activeCampaign);
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <InfoCard title="Testnet only" tone="warning">
        This page reads public Horizon testnet payment history and local expense records. It is not
        for real donations, custody, tax receipts, or mainnet transfers.
      </InfoCard>
      <div className="mt-5">
        <CampaignCard campaign={campaign} />
      </div>
      <div className="mt-5">
        <TrackerSummary donations={donations} expenses={expenses} />
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-[var(--ink)]">Incoming Stellar donations</h2>
        <button
          type="button"
          onClick={() => loadDonations(campaign)}
          className="focus-ring inline-flex items-center gap-2 rounded border border-[var(--line)] bg-white px-3 py-2 text-sm font-semibold hover:bg-[#eef4f1]"
        >
          <RefreshCw size={16} /> Refresh
        </button>
      </div>
      {error ? <p className="mt-3 rounded border border-[#e7aaa0] bg-[#fff1ef] p-3 text-sm text-[#8a2d22]">{error}</p> : null}
      <div className="mt-3">
        <DonationTable donations={donations} loading={loading} />
      </div>
      <h2 className="mt-8 text-xl font-bold text-[var(--ink)]">Expense records and proof</h2>
      <div className="mt-3">
        <ExpenseTable expenses={expenses} />
      </div>
    </main>
  );
}
