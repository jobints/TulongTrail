# TulongTrail

TulongTrail is a Stellar testnet proof-of-spending tracker for barangay aid drives. Donors send native testnet XLM to a campaign wallet, and the public tracker shows incoming donations, organizer expense records, proof links, public Stellar transaction links, and remaining balance.

## Problem

Small aid drives often lose donor trust because proof is scattered across screenshots, chats, and social media posts. Donors rarely get one clear page showing funds received, expenses, proof, remaining balance, and transaction links.

## Solution

TulongTrail combines public Stellar testnet payment history with local organizer expense records. It is intentionally scoped as a working hackathon MVP: one campaign wallet, native XLM payments, Freighter signing, Horizon reads, and localStorage records.

## Why Stellar

Stellar gives the demo a public payment trail without custody. Freighter lets donors sign transactions themselves, Horizon testnet lets the tracker fetch incoming payments, and Stellar Expert testnet links make every donation inspectable.

## MVP features

- Organizer campaign setup stored in localStorage
- Freighter wallet connect for donors
- Donor XLM balance display
- Native XLM testnet donation flow
- Horizon-powered incoming payment table
- Expense records with category, recipient, notes, and proof URL
- Total received, total expenses, and remaining balance summary
- Stellar Expert testnet links for transactions and campaign wallet
- Demo guide and judging pitch page

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- `@stellar/stellar-sdk`
- `@stellar/freighter-api`
- Stellar testnet
- Horizon testnet
- Freighter wallet
- localStorage

## Setup

Users need:

- Node.js 18+
- npm
- Chrome
- Freighter wallet
- Stellar testnet account with friendbot-funded XLM

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

```env
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_STELLAR_HORIZON_URL=https://horizon-testnet.stellar.org
NEXT_PUBLIC_CAMPAIGN_WALLET=
```

If `NEXT_PUBLIC_CAMPAIGN_WALLET` is empty, open `/organizer` and paste a campaign wallet public key. Never paste a secret key.

## How to get testnet XLM

1. Create or select a testnet account in Freighter.
2. Copy the public key.
3. Fund it with Friendbot at `https://friendbot.stellar.org?addr=YOUR_PUBLIC_KEY`.
4. Refresh the balance on `/donate`.

## How to run locally

```bash
npm run dev
```

For a production check:

```bash
npm run build
```

## Demo script

After a flood in Pasig, volunteers launch a barangay aid campaign. Donors send testnet XLM. The tracker shows 1,000 XLM received, 600 XLM spent on food packs, 200 XLM spent on hygiene kits, and 200 XLM remaining.

Judge flow:

1. Open `/organizer`, save campaign details with a valid testnet campaign wallet.
2. Open `/donate`, connect Freighter, and send a small XLM donation.
3. Open `/campaign`, refresh incoming donations from Horizon.
4. Return to `/organizer`, add food-pack or hygiene-kit expenses with proof links.
5. Open `/campaign` again and show total received, total expenses, remaining balance, proof links, and Stellar Expert transaction links.

## Known limitations

- Testnet only
- Native XLM only
- One campaign per browser
- Expenses are localStorage records, not shared database records
- No authentication or role system
- No receipt uploads
- No verifier approvals yet
- No mainnet, custody, secret key input, KYC, tax receipt, email, SMS, or charity registration logic

## Future improvements

- USDC support
- Receipt image uploads
- Verifier wallet approvals
- Milestone-based releases with claimable balances
- Multi-campaign dashboard
- Exportable transparency report
- Public comments or audit notes

Milestone payouts could start as local campaign milestones for Food packs, Hygiene kits, and Medicine. A future Stellar implementation could use claimable balances so funds are released only when verifier wallets approve proof for each aid milestone.

## Submission summary

TulongTrail fits the Financial Inclusion & Everyday Payments track because it replaces an informal cash-and-screenshot workflow with a transparent aid distribution tracker. The strongest demo is not only that someone donated; it is that everyone can see where the money went.
