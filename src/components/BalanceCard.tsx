"use client";

import { RefreshCw, Wallet } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { formatXlm } from "@/lib/format";
import { getAccountBalances } from "@/lib/stellar";

export default function BalanceCard({ publicKey }: { publicKey: string }) {
  const [balance, setBalance] = useState("0");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadBalance = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await getAccountBalances(publicKey);
      setBalance(result.xlm);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load balance.");
    } finally {
      setLoading(false);
    }
  }, [publicKey]);

  useEffect(() => {
    if (publicKey) void loadBalance();
  }, [loadBalance, publicKey]);

  return (
    <section className="rounded-lg border border-[var(--line)] bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-[var(--muted)]">Donor XLM balance</p>
          <p className="mt-2 text-2xl font-bold text-[var(--ink)]">
            {loading ? "Loading..." : formatXlm(balance)}
          </p>
        </div>
        <Wallet className="text-[var(--accent)]" size={24} />
      </div>
      {error ? <p className="mt-3 text-sm text-[#a33a2b]">{error}</p> : null}
      <button
        type="button"
        onClick={loadBalance}
        disabled={loading}
        title="Refresh balance"
        className="focus-ring mt-4 inline-flex h-9 w-9 items-center justify-center rounded border border-[var(--line)] hover:bg-[#eef4f1] disabled:opacity-50"
      >
        <RefreshCw size={16} />
      </button>
    </section>
  );
}
