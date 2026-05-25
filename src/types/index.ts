export type Category =
  | 'Hogar' | 'Alimentos' | 'Transporte' | 'Entretenimiento'
  | 'Salud' | 'Compras' | 'Educacion' | 'Utilidades' 
  | 'Ahorros' | 'Salario' | 'Otros';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: Category;
  date: string; // ISO string
  note?: string;
}

export interface BudgetLimit {
  category: Category;
  limit: number;
}

export interface MonthlySnapshot {
  month: string; // "Jan", "Feb" …
  income: number;
  expenses: number;
}