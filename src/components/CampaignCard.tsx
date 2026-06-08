import { ExternalLink, MapPin } from "lucide-react";
import type { Campaign } from "@/lib/types";
import { formatDate, formatXlm } from "@/lib/format";
import { getStellarExpertAccountUrl, shortenAddress } from "@/lib/stellar";
import CopyButton from "./CopyButton";

export default function CampaignCard({ campaign }: { campaign: Campaign | null }) {
  if (!campaign) {
    return (
      <div className="rounded-lg border border-dashed border-[var(--line)] bg-white p-5 text-sm text-[var(--muted)]">
        No campaign is saved yet. Add one on the organizer page or set
        NEXT_PUBLIC_CAMPAIGN_WALLET in your environment.
      </div>
    );
  }

  return (
    <section className="rounded-lg border border-[var(--line)] bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {campaign.status}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[var(--ink)]">{campaign.title}</h1>
          <p className="mt-2 flex items-center gap-2 text-sm text-[var(--muted)]">
            <MapPin size={16} /> {campaign.location} · Started {formatDate(campaign.startDate)}
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-xs text-[var(--muted)]">Target</p>
          <p className="text-lg font-semibold">{formatXlm(campaign.targetAmount)}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{campaign.description}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2 rounded bg-[#f1f5f1] p-3 text-sm">
        <span className="font-medium text-[var(--ink)]">Campaign wallet</span>
        <code className="break-all text-xs text-[var(--muted)]">{shortenAddress(campaign.campaignWallet)}</code>
        <CopyButton value={campaign.campaignWallet} label="Copy campaign wallet" />
        <a
          href={getStellarExpertAccountUrl(campaign.campaignWallet)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-[var(--accent-dark)] hover:bg-white"
        >
          Stellar Expert <ExternalLink size={13} />
        </a>
      </div>
    </section>
  );
}
