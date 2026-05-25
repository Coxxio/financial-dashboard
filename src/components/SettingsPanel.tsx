import { useUIStore } from '../store/uiStore';
import type { ChartKey, ChartType } from '../store/uiStore';
import type { Category } from '../types/index.ts';
import { CATEGORY_COLORS } from '../utils/index.ts';

const CHART_LABELS: Record<ChartKey, string> = {
  incomeExpense: 'Ingresos vs Gastos',
  categoryBreakdown: 'Por Categoría',
  balanceTrend: 'Balance Acumulado',
};

const CHART_TYPE_OPTIONS: Record<ChartKey, ChartType[]> = {
  incomeExpense: ['bar', 'line', 'area'],
  categoryBreakdown: ['pie', 'bar'],
  balanceTrend: ['line', 'area', 'bar'],
};

const CHART_TYPE_LABELS: Record<ChartType, string> = {
  bar: 'Barras',
  line: 'Línea',
  area: 'Área',
  pie: 'Pastel',
};

const ALL_CATEGORIES: Category[] = [
  'Hogar', 'Alimentos', 'Transporte', 'Entretenimiento',
  'Salud', 'Compras', 'Educacion', 'Utilidades', 'Ahorros', 'Otros', 'Salario',
];

export function SettingsPanel() {
  const visibleCharts = useUIStore((s) => s.visibleCharts);
  const chartTypes = useUIStore((s) => s.chartTypes);
  const selectedCategories = useUIStore((s) => s.selectedCategories);
  const toggleChart = useUIStore((s) => s.toggleChart);
  const setChartType = useUIStore((s) => s.setChartType);
  const setSelectedCategories = useUIStore((s) => s.setSelectedCategories);
  const toggleSettings = useUIStore((s) => s.toggleSettings);
  const categoriesOpen = useUIStore((s) => s.categoriesOpen);
  const toggleCategoriesOpen = useUIStore((s) => s.toggleCategoriesOpen);

  const charts: { key: ChartKey; name: string }[] = [
    { key: 'incomeExpense', name: 'Ingresos vs Gastos' },
    { key: 'categoryBreakdown', name: 'Por Categoría' },
    { key: 'balanceTrend', name: 'Balance Acumulado' },
  ];

  function toggleCategory(cat: Category) {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex justify-end" onClick={toggleSettings}>
      <div className="flex-1" />
      <div
        className="w-80 bg-[--bg-card] border-l border-[--border] shadow-lg-card h-full overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[--border]">
          <h2 className="text-base font-display font-bold text-[--text-primary]">
            Personalizar Gráficas
          </h2>
          <button
            onClick={toggleSettings}
            className="w-8 h-8 rounded-lg hover:bg-[--bg-hover] flex items-center justify-center text-[--text-muted]"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-5 space-y-6">
          <section>
            <h3 className="text-sm font-semibold text-[--text-primary] mb-3">Visibilidad</h3>
            <div className="space-y-2">
              {charts.map(({ key, name }) => (
                <button
                  key={key}
                  onClick={() => toggleChart(key)}
                  className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-[--bg-hover] cursor-pointer transition-colors w-full text-left"
                >
                  <div
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${
                      visibleCharts[key]
                        ? 'bg-[--accent] border-[--accent]'
                        : 'border-[--border] bg-[--bg]'
                    }`}
                  >
                    {visibleCharts[key] && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm text-[--text-primary]">{name}</span>
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-[--text-primary] mb-3">Tipo de gráfica</h3>
            <div className="space-y-3">
              {charts.map(({ key }) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-sm text-[--text-secondary]">{CHART_LABELS[key]}</span>
                  <select
                    value={chartTypes[key]}
                    onChange={(e) => setChartType(key, e.target.value as ChartType)}
                    className="h-8 px-2 rounded-lg bg-[--bg] border border-[--border] text-xs text-[--text-primary] focus:outline-none focus:ring-2 focus:ring-[--accent]"
                  >
                    {CHART_TYPE_OPTIONS[key].map((t) => (
                      <option key={t} value={t}>
                        {CHART_TYPE_LABELS[t]}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </section>

          <section>
            <button onClick={toggleCategoriesOpen} className="flex items-center justify-between w-full">
              <h3 className="text-sm font-semibold text-[--text-primary] mb-3">Categorías</h3>
              <svg className="w-4 h-4 text-[--text-primary]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {categoriesOpen && (
              <div className="space-y-1.5">
                {ALL_CATEGORIES.map((cat) => {
                  const active = selectedCategories.includes(cat);
                  return (
                    <label
                    key={cat}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-[--bg-hover] cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => toggleCategory(cat)}
                      className="w-4 h-4 rounded border-[--border] text-[--accent] focus:ring-[--accent]"
                    />
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: CATEGORY_COLORS[cat] || '#94a3b8' }}
                    />
                    <span className="text-sm text-[--text-primary]">{cat}</span>
                  </label>
                );
              })}
            </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
