import { useState, useMemo } from 'react';
import {
  PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { useMonthTotals } from '../../store/transactionStore';
import { useUIStore } from '../../store/uiStore';
import type { TransactionType, Category } from '../../types/index.ts';
import { formatCurrency, CATEGORY_COLORS } from '../../utils/index.ts';
import { ChartCustomizer } from './ChartCustomizer';

const ALL_CATEGORIES: Category[] = [
  'Hogar', 'Alimentos', 'Transporte', 'Entretenimiento',
  'Salud', 'Compras', 'Educacion', 'Utilidades', 'Ahorros', 'Otros', 'Salario',
];

export function CategoryBreakdownChart() {
  const chartType = useUIStore((s) => s.chartTypes.categoryBreakdown);
  const selectedCategories = useUIStore((s) => s.selectedCategories);
  const [filterType, setFilterType] = useState<TransactionType>('expense');

  const { txs } = useMonthTotals();
  const filtered = txs.filter(
    (t) => t.type === filterType && selectedCategories.includes(t.category)
  );

  const data = useMemo(() => {
    const totals: Record<string, number> = {};
    for (const cat of ALL_CATEGORIES) totals[cat] = 0;
    filtered.forEach((t) => { totals[t.category] = (totals[t.category] || 0) + t.amount; });
    return ALL_CATEGORIES.filter((c) => (totals[c] || 0) > 0).map((name) => ({
      name,
      value: totals[name],
      color: CATEGORY_COLORS[name] || '#94a3b8',
    }));
  }, [filtered]);

  if (data.length === 0) {
    return (
      <div className="bg-[--bg-card] rounded-xl shadow-card border border-[--border] p-5">        <div className="flex items-center justify-between mb-4 max-[380px]:flex-col max-[380px]:items-start max-[380px]:gap-2">
          <h3 className="text-base font-display font-bold text-[--text-primary]">Por Categoría</h3>
                    <div className="flex h-7 rounded-md bg-[--bg] border border-[--border] overflow-hidden">
            <button
              onClick={() => setFilterType('expense')}
              className={`px-2.5 text-xs font-medium transition-colors ${
                filterType === 'expense'
                  ? 'bg-[--red] text-white'
                  : 'text-[--text-secondary]'
              }`}
            >
              Gastos
            </button>
            <button
              onClick={() => setFilterType('income')}
              className={`px-2.5 text-xs font-medium transition-colors ${
                filterType === 'income'
                  ? 'bg-[--accent] text-white'
                  : 'text-[--text-secondary]'
              }`}
            >
              Ingresos
            </button>
          </div>
          <ChartCustomizer chartKey="categoryBreakdown" />
        </div>
        <div className="h-[300px] flex items-center justify-center text-sm text-[--text-muted]">
          No hay datos para mostrar
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[--bg-card] rounded-xl shadow-card border border-[--border] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-display font-bold text-[--text-primary]">Por Categoría</h3>
        <div className="flex items-center gap-2">
          <div className="flex h-7 rounded-md bg-[--bg] border border-[--border] overflow-hidden">
            <button
              onClick={() => setFilterType('expense')}
              className={`px-2.5 text-xs font-medium transition-colors ${
                filterType === 'expense'
                  ? 'bg-[--red] text-white'
                  : 'text-[--text-secondary]'
              }`}
            >
              Gastos
            </button>
            <button
              onClick={() => setFilterType('income')}
              className={`px-2.5 text-xs font-medium transition-colors ${
                filterType === 'income'
                  ? 'bg-[--accent] text-white'
                  : 'text-[--text-secondary]'
              }`}
            >
              Ingresos
            </button>
          </div>
          <ChartCustomizer chartKey="categoryBreakdown" />
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        {chartType === 'pie' ? (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
              nameKey="name"
              label
              labelLine={true}
              cornerRadius="5%"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<PieTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 12 }}
              formatter={(value: string) => (
                <span style={{ color: 'var(--text-secondary)' }}>{value}</span>
              )}
            />
          </PieChart>
        ) : (
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis type="number" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} width={100} />
            <Tooltip content={<PieTooltip />} />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}

interface TooltipPayloadItem {
  payload: { name: string; value: number; color: string };
}

function PieTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayloadItem[] }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-[--bg-card] border border-[--border] rounded-lg shadow-lg-card p-3 text-sm">
      <div className="flex items-center gap-2 mb-1">
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
        <span className="font-medium text-[--text-primary]">{d.name}</span>
      </div>
      <p className="text-[--text-secondary]">{formatCurrency(d.value)}</p>
    </div>
  );
}
