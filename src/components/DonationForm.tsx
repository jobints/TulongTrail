"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { signTransactionXdr } from "@/lib/freighter";
import {
  createPaymentTransaction,
  isValidPublicKey,
  shortenAddress,
  submitSignedTransaction,
} from "@/lib/stellar";
import type { TransactionResult } from "@/lib/types";
import TransactionResultView from "./TransactionResult";

type Status = "idle" | "building" | "signing" | "submitting";

export default function DonationForm({
  donorPublicKey,
  campaignWallet,
  onSuccess,
}: {
  donorPublicKey: string;
  campaignWallet: string;
  onSuccess?: () => void;
}) {
  const [amount, setAmount] = useState("5");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<TransactionResult | null>(null);
  const busy = status !== "idle";

  async function submitDonation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setResult(null);

    if (!donorPublicKey) {
      setError("Connect Freighter before sending a donation.");
      return;
    }
    if (!isValidPublicKey(campaignWallet)) {
      setError("Add a valid campaign wallet first.");
      return;
    }
    if (!Number(amount) || Number(amount) <= 0) {
      setError("Enter a positive XLM amount.");
      return;
    }

    try {
      setStatus("building");
      const xdr = await createPaymentTransaction({
        sourcePublicKey: donorPublicKey,
        destinationPublicKey: campaignWallet,
        amount,
        memoText: "TulongTrail donation",
      });
      setStatus("signing");
      const signedXdr = await signTransactionXdr(xdr);
      setStatus("submitting");
      const hash = await submitSignedTransaction(signedXdr);
      setResult({
        hash,
        status: "success",
        message: "Donation submitted to Stellar testnet.",
      });
      onSuccess?.();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Donation failed.";
      setResult({ hash: "", status: "error", message });
    } finally {
      setStatus("idle");
    }
  }

  const statusText = {
    idle: "Send testnet XLM",
    building: "Building transaction...",
    signing: "Waiting for Freighter...",
    submitting: "Submitting...",
  }[status];

  return (
    <form onSubmit={submitDonation} className="rounded-lg border border-[var(--line)] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-[var(--ink)]">Send a donation</h2>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Destination: <code>{campaignWallet ? shortenAddress(campaignWallet) : "No campaign wallet"}</code>
      </p>
      <label className="mt-4 block text-sm font-medium" htmlFor="amount">
        Amount in XLM
      </label>
      <input
        id="amount"
        type="number"
        min="0.0000001"
        step="0.0000001"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        className="focus-ring mt-2 w-full rounded border border-[var(--line)] px-3 py-2"
      />
      {error ? <p className="mt-3 text-sm text-[#a33a2b]">{error}</p> : null}
      <button
        type="submit"
        disabled={busy || !donorPublicKey}
        className="focus-ring mt-4 inline-flex items-center gap-2 rounded bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-dark)] disabled:opacity-60"
      >
        <Send size={16} /> {statusText}
      </button>
      <div className="mt-4">
        <TransactionResultView result={result} />
      </div>
    </form>
  );
}
