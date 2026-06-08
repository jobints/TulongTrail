"use client";

import { LogIn, LogOut } from "lucide-react";
import { useState } from "react";
import { connectWallet, isFreighterInstalled } from "@/lib/freighter";
import { shortenAddress } from "@/lib/stellar";
import CopyButton from "./CopyButton";

export default function WalletConnect({
  publicKey,
  onConnected,
}: {
  publicKey: string;
  onConnected: (publicKey: string) => void;
}) {
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState("");

  async function connect() {
    setConnecting(true);
    setError("");
    try {
      const installed = await isFreighterInstalled();
      if (!installed) throw new Error("Freighter is not installed or is locked.");
      const address = await connectWallet();
      onConnected(address);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not connect Freighter.");
    } finally {
      setConnecting(false);
    }
  }

  if (publicKey) {
    return (
      <section className="rounded-lg border border-[var(--line)] bg-white p-4 shadow-sm">
        <p className="text-sm text-[var(--muted)]">Connected donor wallet</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <code className="break-all text-sm font-semibold">{shortenAddress(publicKey)}</code>
          <CopyButton value={publicKey} label="Copy donor wallet" />
          <button
            type="button"
            onClick={() => onConnected("")}
            title="Disconnect"
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded border border-[var(--line)] hover:bg-[#eef4f1]"
          >
            <LogOut size={16} />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-lg border border-[var(--line)] bg-white p-4 shadow-sm">
      <button
        type="button"
        onClick={connect}
        disabled={connecting}
        className="focus-ring inline-flex items-center gap-2 rounded bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--accent-dark)] disabled:opacity-60"
      >
        <LogIn size={16} /> {connecting ? "Connecting..." : "Connect Freighter"}
      </button>
      {error ? <p className="mt-3 text-sm text-[#a33a2b]">{error}</p> : null}
      <p className="mt-3 text-sm text-[var(--muted)]">
        Use a Stellar testnet account in Freighter. TulongTrail never asks for a secret key.
      </p>
    </section>
  );
}
