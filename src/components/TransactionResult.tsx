import { ExternalLink } from "lucide-react";
import type { TransactionResult as Result } from "@/lib/types";
import { getStellarExpertTxUrl, shortenAddress } from "@/lib/stellar";

export default function TransactionResult({ result }: { result: Result | null }) {
  if (!result) return null;

  const isSuccess = result.status === "success";
  return (
    <div
      className={`rounded-lg border p-4 text-sm ${
        isSuccess ? "border-[#9bc9b8] bg-[#edf8f3]" : "border-[#e7aaa0] bg-[#fff1ef]"
      }`}
    >
      <p className="font-semibold">{result.message}</p>
      {isSuccess ? (
        <a
          href={getStellarExpertTxUrl(result.hash)}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-[var(--accent-dark)] hover:underline"
        >
          {shortenAddress(result.hash)} <ExternalLink size={13} />
        </a>
      ) : null}
    </div>
  );
}
