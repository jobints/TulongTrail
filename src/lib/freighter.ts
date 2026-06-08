import { getNetworkPassphrase } from "./stellar";

type FreighterResult = {
  address?: string;
  publicKey?: string;
  isConnected?: boolean;
  signedTxXdr?: string;
  signedXDR?: string;
  error?: string;
};

type FreighterResponse = string | boolean | FreighterResult;

type FreighterApi = {
  isConnected?: () => Promise<FreighterResponse> | FreighterResponse;
  requestAccess?: () => Promise<FreighterResponse> | FreighterResponse;
  getAddress?: () => Promise<FreighterResponse> | FreighterResponse;
  getPublicKey?: () => Promise<FreighterResponse> | FreighterResponse;
  signTransaction?: (
    xdr: string,
    options: { networkPassphrase: string; network: "TESTNET" },
  ) => Promise<FreighterResponse> | FreighterResponse;
};

function isFreighterResult(value: FreighterResponse): value is FreighterResult {
  return typeof value === "object" && value !== null;
}

async function getFreighterApi(): Promise<FreighterApi> {
  return (await import("@stellar/freighter-api")) as FreighterApi;
}

function withTimeout<T>(promise: Promise<T>, message: string, ms = 3000): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error(message)), ms)),
  ]);
}

export async function isFreighterInstalled() {
  const freighter = await getFreighterApi();
  if (typeof freighter.isConnected !== "function") return false;
  const result = await withTimeout(
    Promise.resolve(freighter.isConnected()),
    "Freighter did not respond. Check that the extension is installed and unlocked.",
  );
  return Boolean(
    isFreighterResult(result) ? result.isConnected || result.address || result.publicKey : result,
  );
}

export async function connectWallet() {
  const freighter = await getFreighterApi();
  if (typeof freighter.requestAccess === "function") {
    const result = await freighter.requestAccess();
    if (isFreighterResult(result) && result.error) throw new Error(result.error);
    return isFreighterResult(result) ? result.address || result.publicKey || "" : String(result);
  }
  return getPublicKey();
}

export async function getPublicKey() {
  const freighter = await getFreighterApi();
  const fn = freighter.getAddress || freighter.getPublicKey;
  if (!fn) throw new Error("Freighter public-key API was not found.");
  const result = await withTimeout(Promise.resolve(fn()), "Freighter did not return an address.");
  if (isFreighterResult(result) && result.error) throw new Error(result.error);
  return isFreighterResult(result) ? result.address || result.publicKey || "" : String(result);
}

export async function signTransactionXdr(xdr: string) {
  const freighter = await getFreighterApi();
  if (typeof freighter.signTransaction !== "function") {
    throw new Error("Freighter signing API was not found.");
  }
  const result = await freighter.signTransaction(xdr, {
    networkPassphrase: getNetworkPassphrase(),
    network: "TESTNET",
  });
  if (isFreighterResult(result) && result.error) throw new Error(result.error);
  if (typeof result === "string") return result;
  if (isFreighterResult(result)) return result.signedTxXdr || result.signedXDR || "";
  throw new Error("Freighter did not return a signed transaction.");
}
