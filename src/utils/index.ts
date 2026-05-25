import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, compact = false): string {
  if (compact && Math.abs(amount) >= 1000) {
    return new Intl.NumberFormat('es-es', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(amount);
  }
  return new Intl.NumberFormat('es-es', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('es-es', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('es-es', {
    month: 'short',
    day: 'numeric',
  });
}

export const CATEGORY_COLORS: Record<string, string> = {
  'Hogar':       '#3b82f6',
  'Alimentos': '#f59e0b',
  'Transporte':     '#8b5cf6',
  'Entretenimiento': '#ec4899',
  'Salud':    '#14b8a6',
  'Compras':      '#f97316',
  'Educacion':     '#6366f1',
  'Utilidades':     '#64748b',
  'Ahorros':       '#22c55e',
  'Otros':         '#94a3b8',
  'Salario':        '#25eb28',
};

export function generateId(): string {
  return `txn_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}