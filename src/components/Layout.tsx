import { type ReactNode, useEffect, useState } from 'react';
import { useTransactionStore } from '../store/transactionStore';
import { useUIStore } from '../store/uiStore';

const MONTHS = Array.from({ length: 12 }, (_, i) => {
  const d = new Date();
  d.setMonth(d.getMonth() - i);
  const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  const label = d.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' });
  return { value, label };
});

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const filterMonth = useTransactionStore((s) => s.filterMonth);
  const setFilterMonth = useTransactionStore((s) => s.setFilterMonth);
  const toggleSettings = useUIStore((s) => s.toggleSettings);
  const [isWide, setIsWide] = useState(() => typeof window !== 'undefined' ? window.innerWidth > 550 : false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') document.documentElement.classList.add('dark');

    const handleResize = () => {
      setIsWide(window.innerWidth > 550);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[--bg]">
      <header className="sticky top-0 z-30 bg-[--bg]/90 backdrop-blur border-b border-[--border]">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[--accent] flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-lg font-display font-bold text-[--text-primary]">
              {isWide && 'Dashboard Financiero'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={filterMonth ?? ''}
              onChange={(e) => setFilterMonth(e.target.value || null)}
              className="h-9 px-3 rounded-lg bg-[--bg-card] border border-[--border] text-sm text-[--text-primary] focus:outline-none focus:ring-2 focus:ring-[--accent]"
            >
              <option value="">Todos los meses</option>
              {MONTHS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>

            <button
              onClick={toggleSettings}
              className="h-9 px-3 rounded-lg bg-[--bg-card] border border-[--border] text-sm text-[--text-secondary] hover:bg-[--bg-hover] transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {isWide && 'Gráficas'}
            </button>

            <button
              onClick={() => {
                document.documentElement.classList.toggle('dark');
                const isDark = document.documentElement.classList.contains('dark');
                localStorage.setItem('theme', isDark ? 'dark' : 'light');
              }}
              className="h-9 w-9 rounded-lg bg-[--bg-card] border border-[--border] text-[--text-secondary] hover:bg-[--bg-hover] transition-colors flex items-center justify-center"
              title="Cambiar tema"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
}
