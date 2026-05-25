import { useUIStore } from '../../store/uiStore';
import type { ChartKey, ChartType } from '../../store/uiStore';

interface Props {
  chartKey: ChartKey;
}

const TYPE_LABELS: Record<ChartType, string> = {
  bar: 'Barras',
  line: 'Línea',
  area: 'Área',
  pie: 'Pastel',
};

export function ChartCustomizer({ chartKey }: Props) {
  const visible = useUIStore((s) => s.visibleCharts[chartKey]);
  const chartType = useUIStore((s) => s.chartTypes[chartKey]);
  const toggleChart = useUIStore((s) => s.toggleChart);
  const setChartType = useUIStore((s) => s.setChartType);

  const types: ChartType[] = chartKey === 'categoryBreakdown' ? ['pie', 'bar'] : ['bar', 'line', 'area'];

  return (
    <div className="flex items-center gap-2">
      <select
        value={chartType}
        onChange={(e) => setChartType(chartKey, e.target.value as ChartType)}
        className="h-7 px-2 rounded-md bg-[--bg] border border-[--border] text-xs text-[--text-secondary] focus:outline-none"
      >
        {types.map((t) => (
          <option key={t} value={t}>
            {TYPE_LABELS[t]}
          </option>
        ))}
      </select>
      <button
        onClick={() => toggleChart(chartKey)}
        className={`w-7 h-7 rounded-md flex items-center justify-center transition-colors ${
          visible
            ? 'text-[--text-secondary] hover:text-[--text-primary]'
            : 'text-[--text-muted] hover:text-[--red]'
        }`}
        title={visible ? 'Ocultar gráfica' : 'Mostrar gráfica'}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          {visible ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
          )}
        </svg>
      </button>
    </div>
  );
}
