export type CampaignStatus = "draft" | "active" | "paused" | "completed";

export interface Campaign {
  id: string;
  title: string;
  location: string;
  cause: string;
  targetAmount: string;
  campaignWallet: string;
  description: string;
  startDate: string;
  status: CampaignStatus;
  createdAt: string;
}

export interface Donation {
  id: string;
  donorPublicKey: string;
  campaignPublicKey: string;
  amount: string;
  asset: "XLM";
  transactionHash: string;
  createdAt: string;
}

export interface Expense {
  id: string;
  title: string;
  category: string;
  amount: string;
  proofUrl: string;
  recipientGroup: string;
  date: string;
  notes: string;
  createdAt: string;
}

export interface WalletState {
  publicKey: string;
  xlmBalance: string;
  connected: boolean;
}

export interface TransactionResult {
  hash: string;
  status: "success" | "error";
  message: string;
}
