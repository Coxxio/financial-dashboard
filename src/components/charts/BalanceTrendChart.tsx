import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { useMonthTotals } from '../../store/transactionStore';
import { useUIStore } from '../../store/uiStore';
import { formatCurrency } from '../../utils/index.ts';
import { ChartCustomizer } from './ChartCustomizer';

export function BalanceTrendChart() {
  const chartType = useUIStore((s) => s.chartTypes.balanceTrend);
const { txs } = useMonthTotals();
  
  const sorted = [...txs].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  const dailyTotals: Record<string, number> = {};
  sorted.forEach((t) => {
    const day = t.date.slice(0, 10);
    dailyTotals[day] = (dailyTotals[day] || 0) + (t.type === 'income' ? t.amount : -t.amount);
  });
  console.log('Daily totals for chart:', dailyTotals);

  const dates = Object.keys(dailyTotals).sort();
  const data = dates.reduce<{ date: string; balance: number }[]>((acc, d) => {
    const prev = acc.length > 0 ? acc[acc.length - 1].balance : 0;
    acc.push({ date: d.slice(5), balance: prev + dailyTotals[d] });
    return acc;
  }, []);

  const commonProps = {
    data,
    margin: { top: 5, right: 10, left: 0, bottom: 5 },
  };

  const chart = (() => {
    switch (chartType) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={{ stroke: 'var(--border)' }} tickLine={false} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<BalanceTooltip />} />
            <Legend wrapperStyle={{ fontSize: 13 }} />
            <Bar dataKey="balance" fill="var(--blue)" radius={[4, 4, 0, 0]} name="Balance" />
          </BarChart>
        );
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={{ stroke: 'var(--border)' }} tickLine={false} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<BalanceTooltip />} />
            <Legend wrapperStyle={{ fontSize: 13 }} />
            <Area type="monotone" dataKey="balance" stroke="var(--blue)" fill="var(--blue)" fillOpacity={0.15} strokeWidth={2} name="Balance" />
          </AreaChart>
        );
      default:
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={{ stroke: 'var(--border)' }} tickLine={false} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<BalanceTooltip />} />
            <Legend wrapperStyle={{ fontSize: 13 }} />
            <Line type="monotone" dataKey="balance" stroke="var(--blue)" strokeWidth={2} dot={false} name="Balance" />
          </LineChart>
        );
    }
  })();

  return (
    <div className="bg-[--bg-card] rounded-xl shadow-card border border-[--border] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-display font-bold text-[--text-primary]">Balance Acumulado</h3>
        <ChartCustomizer chartKey="balanceTrend" />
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

function BalanceTooltip({ active, payload, label }: { active?: boolean; payload?: TooltipItem[]; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="bg-[--bg-card] border border-[--border] rounded-lg shadow-lg-card p-3 text-sm">
      <p className="text-[--text-muted] mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }} className="font-medium">
          {p.name}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
}
