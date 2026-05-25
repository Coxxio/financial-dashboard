import { useMonthTotals } from '../store/transactionStore';
import { seedBudgetLimits } from '../seeds/index.ts';
import { CATEGORY_COLORS, formatCurrency } from '../utils/index.ts';

export function BudgetProgress() {
  const { txs } = useMonthTotals();


  const spentByCategory: Record<string, number> = {};
  txs.forEach((t) => {
    spentByCategory[t.category] = (spentByCategory[t.category] || 0) + t.amount;
  });

  const budgets = seedBudgetLimits.map((b) => {
    const spent = spentByCategory[b.category] || 0;
    const pct = Math.min((spent / b.limit) * 100, 100);
    return { ...b, spent, pct };
  });

  return (
    <div className="bg-[--bg-card] rounded-xl shadow-card border border-[--border] p-5">
      <h2 className="text-base font-display font-bold text-[--text-primary] mb-4">
        Presupuesto Mensual
      </h2>
      <div className="space-y-3">
        {budgets.map((b) => (
          <div key={b.category}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: CATEGORY_COLORS[b.category] || '#94a3b8' }}
                />
                <span className="text-sm text-[--text-primary]">{b.category}</span>
              </div>
              <span className={`text-xs ${
                  b.pct > 90 ? 'text-[--red]' : b.pct > 70 ? 'text-[--amber]' : 'text-[--accent]'
                }`}>
                {formatCurrency(b.spent)} / {formatCurrency(b.limit)}
              </span>
            </div>
            <div className="h-2 rounded-full bg-[--bg] overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  b.pct > 90 ? 'bg-[--red]' : b.pct > 70 ? 'bg-[--amber]' : 'bg-[--accent]'
                }`}
                style={{ width: `${b.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
