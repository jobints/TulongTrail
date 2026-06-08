"use client";

import { useEffect, useState } from "react";
import BalanceCard from "@/components/BalanceCard";
import CampaignCard from "@/components/CampaignCard";
import DonationForm from "@/components/DonationForm";
import InfoCard from "@/components/InfoCard";
import WalletConnect from "@/components/WalletConnect";
import { getCampaign } from "@/lib/storage";
import type { Campaign } from "@/lib/types";

export default function DonatePage() {
  const [publicKey, setPublicKey] = useState("");
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const envWallet = process.env.NEXT_PUBLIC_CAMPAIGN_WALLET || "";
  const campaignWallet = campaign?.campaignWallet || envWallet;

  useEffect(() => {
    setCampaign(getCampaign());
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <InfoCard title="Donor flow" tone="warning">
        Connect Freighter, confirm the campaign wallet, and send a small native XLM payment on
        Stellar testnet. No secret keys are requested or stored.
      </InfoCard>
      <div className="mt-5 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-5">
          <WalletConnect publicKey={publicKey} onConnected={setPublicKey} />
          {publicKey ? <BalanceCard publicKey={publicKey} /> : null}
          <CampaignCard campaign={campaign} />
        </div>
        <DonationForm donorPublicKey={publicKey} campaignWallet={campaignWallet} />
      </div>
    </main>
  );
}
