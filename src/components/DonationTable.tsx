import { ExternalLink } from "lucide-react";
import { formatDateTime, formatXlm } from "@/lib/format";
import { getStellarExpertTxUrl, shortenAddress } from "@/lib/stellar";
import type { Donation } from "@/lib/types";
import CopyButton from "./CopyButton";

export default function DonationTable({ donations, loading }: { donations: Donation[]; loading?: boolean }) {
  if (loading) {
    return <div className="rounded-lg border border-[var(--line)] bg-white p-5 text-sm">Loading Stellar payments...</div>;
  }

  if (!donations.length) {
    return (
      <div className="rounded-lg border border-dashed border-[var(--line)] bg-white p-5 text-sm text-[var(--muted)]">
        No incoming native XLM payments found yet for this campaign wallet.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[var(--line)] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#eef4f1] text-xs uppercase text-[var(--muted)]">
            <tr>
              <th className="px-4 py-3">Donor</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Timestamp</th>
              <th className="px-4 py-3">Transaction</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--line)]">
            {donations.map((donation) => (
              <tr key={donation.id}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <code>{shortenAddress(donation.donorPublicKey)}</code>
                    <CopyButton value={donation.donorPublicKey} label="Copy donor address" />
                  </div>
                </td>
                <td className="px-4 py-3 font-semibold">{formatXlm(donation.amount)}</td>
                <td className="px-4 py-3 text-[var(--muted)]">{formatDateTime(donation.createdAt)}</td>
                <td className="px-4 py-3">
                  <a
                    href={getStellarExpertTxUrl(donation.transactionHash)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--accent-dark)] hover:underline"
                  >
                    {shortenAddress(donation.transactionHash)} <ExternalLink size={13} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
