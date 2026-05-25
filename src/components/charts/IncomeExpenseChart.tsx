import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { useMonthlySnapshots } from '../../store/transactionStore';
import { useUIStore } from '../../store/uiStore';
import { formatCurrency } from '../../utils/index.ts';
import { ChartCustomizer } from './ChartCustomizer';

export function IncomeExpenseChart() {
  const dateRange = useUIStore((s) => s.dateRange);
  const chartType = useUIStore((s) => s.chartTypes.incomeExpense);
  const months = dateRange === 'all' ? 12 : dateRange === '7d' || dateRange === '30d' ? 1 : dateRange === '3m' ? 3 : dateRange === '6m' ? 6 : 12;
  const data = useMonthlySnapshots(months);

  const commonProps = {
    data,
    margin: { top: 5, right: 10, left: 0, bottom: 5 },
  };

  const chart = (() => {
    switch (chartType) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={{ stroke: 'var(--border)' }} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 13 }} />
            <Line type="monotone" dataKey="income" stroke="var(--accent)" strokeWidth={2} dot={{ r: 3 }} name="Ingresos" />
            <Line type="monotone" dataKey="expenses" stroke="var(--red)" strokeWidth={2} dot={{ r: 3 }} name="Gastos" />
          </LineChart>
        );
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={{ stroke: 'var(--border)' }} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 13 }} />
            <Area type="monotone" dataKey="income" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.15} strokeWidth={2} name="Ingresos" />
            <Area type="monotone" dataKey="expenses" stroke="var(--red)" fill="var(--red)" fillOpacity={0.15} strokeWidth={2} name="Gastos" />
          </AreaChart>
        );
      default:
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={{ stroke: 'var(--border)' }} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 13 }} />
            <Bar dataKey="income" fill="var(--accent)" radius={[4, 4, 0, 0]} name="Ingresos" />
            <Bar dataKey="expenses" fill="var(--red)" radius={[4, 4, 0, 0]} name="Gastos" />
          </BarChart>
        );
    }
  })();

  return (
    <div className="bg-[--bg-card] rounded-xl shadow-card border border-[--border] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-display font-bold text-[--text-primary]">Ingresos vs Gastos Anuales</h3>
        <ChartCustomizer chartKey="incomeExpense" />
      </div>
      <ResponsiveContainer width="100%" height={300}>
        {chart}
      </ResponsiveContainer>
    </div>
  );
}

interface TooltipItem {
  dataKey: string;
  value: number;
  color: string;
  name: string;
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: TooltipItem[]; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="bg-[--bg-card] border border-[--border] rounded-lg shadow-lg-card p-3 text-sm">
      <p className="font-medium text-[--text-primary] mb-1.5">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          {p.name}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
}
