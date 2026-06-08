import {
  Asset,
  BASE_FEE,
  Horizon,
  Keypair,
  Memo,
  Networks,
  Operation,
  TransactionBuilder,
} from "@stellar/stellar-sdk";
import type { Donation } from "./types";

const HORIZON_URL =
  process.env.NEXT_PUBLIC_STELLAR_HORIZON_URL || "https://horizon-testnet.stellar.org";

type HorizonPaymentRecord = {
  id: string;
  type: string;
  asset_type?: string;
  to?: string;
  from?: string;
  amount?: string;
  transaction_hash: string;
  created_at: string;
};

export function getServer() {
  return new Horizon.Server(HORIZON_URL);
}

export function getNetworkPassphrase() {
  return Networks.TESTNET;
}

export function isValidPublicKey(publicKey: string) {
  try {
    return Keypair.fromPublicKey(publicKey).publicKey() === publicKey;
  } catch {
    return false;
  }
}

export function shortenAddress(publicKey: string) {
  if (!publicKey) return "";
  return `${publicKey.slice(0, 6)}...${publicKey.slice(-6)}`;
}

export function stroopsToXlm(stroops: string | number) {
  return (Number(stroops) / 10_000_000).toFixed(7).replace(/0+$/, "").replace(/\.$/, "");
}

export function xlmToStroops(xlm: string | number) {
  return Math.round(Number(xlm) * 10_000_000).toString();
}

export async function getAccountBalances(publicKey: string) {
  const account = await getServer().loadAccount(publicKey);
  const native = account.balances.find((balance) => balance.asset_type === "native");
  return {
    xlm: native?.balance || "0",
    balances: account.balances,
  };
}

export async function createPaymentTransaction({
  sourcePublicKey,
  destinationPublicKey,
  amount,
  memoText,
}: {
  sourcePublicKey: string;
  destinationPublicKey: string;
  amount: string;
  memoText?: string;
}) {
  const account = await getServer().loadAccount(sourcePublicKey);
  const builder = new TransactionBuilder(account, {
    fee: BASE_FEE,
    networkPassphrase: getNetworkPassphrase(),
  }).addOperation(
    Operation.payment({
      destination: destinationPublicKey,
      asset: Asset.native(),
      amount,
    }),
  );

  if (memoText?.trim()) {
    builder.addMemo(Memo.text(memoText.trim().slice(0, 28)));
  }

  return builder.setTimeout(60).build().toXDR();
}

export async function submitSignedTransaction(signedXdr: string) {
  const tx = TransactionBuilder.fromXDR(signedXdr, getNetworkPassphrase());
  const result = await getServer().submitTransaction(tx);
  return result.hash;
}

export async function getIncomingPaymentsForCampaign(campaignPublicKey: string): Promise<Donation[]> {
  if (!isValidPublicKey(campaignPublicKey)) return [];
  const records = await getServer()
    .payments()
    .forAccount(campaignPublicKey)
    .order("desc")
    .limit(100)
    .call();

  return (records.records as HorizonPaymentRecord[])
    .filter((record) => {
      return (
        record.type === "payment" &&
        record.asset_type === "native" &&
        record.to === campaignPublicKey &&
        record.from !== campaignPublicKey
      );
    })
    .map((record) => ({
      id: record.id,
      donorPublicKey: record.from || "",
      campaignPublicKey,
      amount: record.amount || "0",
      asset: "XLM",
      transactionHash: record.transaction_hash,
      createdAt: record.created_at,
    }));
}

export function getStellarExpertTxUrl(hash: string) {
  return `https://stellar.expert/explorer/testnet/tx/${hash}`;
}

export function getStellarExpertAccountUrl(publicKey: string) {
  return `https://stellar.expert/explorer/testnet/account/${publicKey}`;
}
