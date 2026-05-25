import { create } from 'zustand';
import type { Transaction, TransactionType, Category, MonthlySnapshot } from '../types/index.ts';
import { seedTransactions } from '../seeds/index.ts';
import { generateId, CATEGORY_COLORS } from '../utils/index.ts';

function getMonthKey(dateStr: string): string {
  return dateStr.slice(0, 7);
}

export function getMonthName(monthKey: string): string {
  const [y, m] = monthKey.split('-').map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString('es-ES', { month: 'short', year: '2-digit' });
}

interface TransactionState {
  transactions: Transaction[];
  filterMonth: string | null;
}

interface TransactionActions {
  addTransaction: (txn: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, txn: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  setFilterMonth: (month: string | null) => void;
}

export const useTransactionStore = create<TransactionState & TransactionActions>((set) => ({
  transactions: [...seedTransactions],
  filterMonth: getMonthKey(new Date().toISOString().slice(0, 10)),

  addTransaction: (txn) =>
    set((s) => ({ transactions: [{ id: generateId(), ...txn }, ...s.transactions] })),

  updateTransaction: (id, partial) =>
    set((s) => ({
      transactions: s.transactions.map((t) => (t.id === id ? { ...t, ...partial } : t)),
    })),

  deleteTransaction: (id) =>
    set((s) => ({ transactions: s.transactions.filter((t) => t.id !== id) })),

  setFilterMonth: (month) => set({ filterMonth: month }),
}));

export function useFilteredTransactions(): Transaction[] {
  const transactions = useTransactionStore((s) => s.transactions);
  const filterMonth = useTransactionStore((s) => s.filterMonth);
  if (!filterMonth) return transactions;
  return transactions.filter((t) => getMonthKey(t.date) === filterMonth);
}

export function useMonthTotals(): { income: number; expense: number; balance: number; txs: Transaction[] } {
  const txs = useFilteredTransactions();
  const income = txs.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = txs.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return { income, expense, balance: income - expense, txs };
}

export function usePreviousMonthTotals(): { income: number; expense: number } {
  const now = new Date();
  const prevKey = getMonthKey(new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString());
  const transactions = useTransactionStore((s) => s.transactions);
  const prev = transactions.filter((t) => getMonthKey(t.date) === prevKey);
  const income = prev.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = prev.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return { income, expense };
}

export function useMonthlySnapshots(months: number): MonthlySnapshot[] {
  const transactions = useTransactionStore((s) => s.transactions);
  const now = new Date();
  const snapshots: MonthlySnapshot[] = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const monthTxs = transactions.filter((t) => t.date.startsWith(monthKey));
    const income = monthTxs.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = monthTxs.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const monthName = d.toLocaleDateString('es-ES', { month: 'short', year: '2-digit' });
    snapshots.push({ month: monthName, income, expenses });
  }
  return snapshots;
}

export function useCategoryTotals(type: TransactionType): { name: string; value: number; color: string }[] {
  const transactions = useTransactionStore((s) => s.transactions);
  const totals: Record<string, number> = {};
  const CATEGORIES: Category[] = [
    'Hogar', 'Alimentos', 'Alimentos', 'Entretenimiento',
    'Salud', 'Compras', 'Educacion', 'Utilidades', 'Ahorros', 'Otros',
  ];
  for (const cat of CATEGORIES) totals[cat] = 0;
  transactions
    .filter((t) => t.type === type)
    .forEach((t) => { totals[t.category] = (totals[t.category] || 0) + t.amount; });
  return CATEGORIES.filter((c) => totals[c] > 0).map((name) => ({
    name,
    value: totals[name],
    color: CATEGORY_COLORS[name] || '#94a3b8',
  }));
}
