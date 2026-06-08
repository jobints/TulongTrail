import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "TulongTrail",
  description: "A Stellar testnet transparency tracker for barangay aid drives.",
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/campaign", label: "Tracker" },
  { href: "/donate", label: "Donate" },
  { href: "/organizer", label: "Organizer" },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-white/90 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="text-lg font-bold tracking-normal text-[var(--ink)]">
              TulongTrail
            </Link>
            <div className="flex flex-wrap gap-1 text-sm text-[var(--muted)]">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded px-3 py-2 hover:bg-[#ecf2ee] hover:text-[var(--ink)]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
