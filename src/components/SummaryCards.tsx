import { useMonthTotals, usePreviousMonthTotals, useTransactionStore } from '../store/transactionStore';
import { formatCurrency } from '../utils/index.ts';

function VariantBadge({ current, previous }: { current: number; previous: number }) {
  if (previous === 0) return null;
  const diff = ((current - previous) / previous) * 100;
  const isPositive = diff >= 0;
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-xs font-medium ${
        isPositive ? 'text-[--accent]' : 'text-[--red]'
      }`}
    >
      <svg
        className={`w-3 h-3 ${isPositive ? '' : 'rotate-180'}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
      {Math.abs(diff).toFixed(1)}%
    </span>
  );
}

export function SummaryCards() {
  const filterMonth = useTransactionStore((s) => s.filterMonth);
  const { income, expense, balance } = useMonthTotals();
  const prev = usePreviousMonthTotals();

  const cards = [
    {
      label: 'Ingresos',
      value: income,
      previous: prev.income,
      color: 'text-[--accent]',
      bg: 'bg-[--accent]/10',
    },
    {
      label: 'Gastos',
      value: expense,
      previous: prev.expense,
      color: 'text-[--red]',
      bg: 'bg-[--red]/10',
    },
    {
      label: 'Balance Neto',
      value: balance,
      previous: prev.income - prev.expense,
      color: balance >= 0 ? 'text-[--blue]' : 'text-[--red]',
      bg: 'bg-[--blue]/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-[--bg-card] rounded-xl p-5 shadow-card border border-[--border]"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[--text-secondary]">{card.label}</span>
            <div className={`w-8 h-8 rounded-lg ${card.bg} flex items-center justify-center`}>
              <span className={`text-sm font-bold ${card.color}`}>
                {card.label === 'Ingresos' ? '↑' : card.label === 'Gastos' ? '↓' : '='}
              </span>
            </div>
          </div>
          <p className={`text-2xl font-display font-bold ${card.color}`}>
            {formatCurrency(card.value)}
          </p>
          {filterMonth && (
            <div className="mt-1 flex items-center gap-2">
              <VariantBadge current={card.value} previous={card.previous} />
              <span className="text-xs text-[--text-muted]">vs mes anterior</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
