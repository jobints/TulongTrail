"use client";

import type { Campaign, Expense } from "./types";

const CAMPAIGN_KEY = "tulongtrail:campaign";
const EXPENSES_KEY = "tulongtrail:expenses";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && Boolean(window.localStorage);
}

export function getCampaign(): Campaign | null {
  if (!canUseStorage()) return null;
  const raw = window.localStorage.getItem(CAMPAIGN_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Campaign;
  } catch {
    return null;
  }
}

export function saveCampaign(campaign: Campaign): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(CAMPAIGN_KEY, JSON.stringify(campaign));
}

export function getExpenses(): Expense[] {
  if (!canUseStorage()) return [];
  const raw = window.localStorage.getItem(EXPENSES_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Expense[];
  } catch {
    return [];
  }
}

export function saveExpense(expense: Expense): void {
  if (!canUseStorage()) return;
  const expenses = getExpenses();
  window.localStorage.setItem(EXPENSES_KEY, JSON.stringify([expense, ...expenses]));
}

export function deleteExpense(expenseId: string): void {
  if (!canUseStorage()) return;
  const expenses = getExpenses().filter((expense) => expense.id !== expenseId);
  window.localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
}

export function clearDemoData(): void {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(CAMPAIGN_KEY);
  window.localStorage.removeItem(EXPENSES_KEY);
}
