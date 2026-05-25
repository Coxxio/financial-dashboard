import { create } from 'zustand';
import type { Category } from '../types/index.ts';

export type ChartKey = 'incomeExpense' | 'categoryBreakdown' | 'balanceTrend';
export type ChartType = 'bar' | 'line' | 'area' | 'pie';
export type DateRange = '7d' | '30d' | '3m' | '6m' | '12m' | 'all';

interface UIState {
  visibleCharts: Record<ChartKey, boolean>;
  chartTypes: Record<ChartKey, ChartType>;
  dateRange: DateRange;
  selectedCategories: Category[];
  showSettings: boolean;
  categoriesOpen: boolean;
}

interface UIActions {
  toggleChart: (key: ChartKey) => void;
  setChartType: (key: ChartKey, type: ChartType) => void;
  setDateRange: (range: DateRange) => void;
  setSelectedCategories: (categories: Category[]) => void;
  toggleSettings: () => void;
  toggleTheme: () => void;
  toggleCategoriesOpen: () => void;
}

const ALL_CATEGORIES: Category[] = [
  'Hogar', 'Alimentos', 'Alimentos', 'Entretenimiento',
  'Salud', 'Compras', 'Educacion', 'Utilidades', 'Ahorros', 'Otros', 'Salario',
];

export const useUIStore = create<UIState & UIActions>((set) => ({
  visibleCharts: {
    incomeExpense: true,
    categoryBreakdown: true,
    balanceTrend: true,
  },
  chartTypes: {
    incomeExpense: 'bar',
    categoryBreakdown: 'pie',
    balanceTrend: 'line',
  },
  dateRange: '12m',
  selectedCategories: ALL_CATEGORIES,
  showSettings: false,
  categoriesOpen: false,

  toggleChart: (key) =>
    set((s) => ({ visibleCharts: { ...s.visibleCharts, [key]: !s.visibleCharts[key] } })),

  setChartType: (key, type) =>
    set((s) => ({ chartTypes: { ...s.chartTypes, [key]: type } })),

  setDateRange: (range) => set({ dateRange: range }),

  setSelectedCategories: (categories) => set({ selectedCategories: categories }),

  toggleSettings: () => set((s) => ({ showSettings: !s.showSettings })),

  toggleTheme: () => {
    document.documentElement.classList.toggle('dark');
    set({});
  },

  toggleCategoriesOpen: () => set((s) => ({ categoriesOpen: !s.categoriesOpen })),
}));
