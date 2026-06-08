"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export default function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copyValue() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={copyValue}
      title={label}
      className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded border border-[var(--line)] bg-white text-[var(--ink)] hover:bg-[#eef4f1]"
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
    </button>
  );
}
