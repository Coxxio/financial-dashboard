import { Layout } from './components/Layout';
import { SummaryCards } from './components/SummaryCards';
import { TransactionList } from './components/TransactionList';
import { BudgetProgress } from './components/BudgetProgress';
import { SettingsPanel } from './components/SettingsPanel';
import { IncomeExpenseChart } from './components/charts/IncomeExpenseChart';
import { CategoryBreakdownChart } from './components/charts/CategoryBreakdownChart';
import { BalanceTrendChart } from './components/charts/BalanceTrendChart';
import { useUIStore } from './store/uiStore';

function App() {
  const showSettings = useUIStore((s) => s.showSettings);
  const incomeVisible = useUIStore((s) => s.visibleCharts.incomeExpense);
  const categoryVisible = useUIStore((s) => s.visibleCharts.categoryBreakdown);
  const balanceVisible = useUIStore((s) => s.visibleCharts.balanceTrend);

  return (
    <Layout>
      <div className="space-y-6">
        <SummaryCards />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {balanceVisible && <BalanceTrendChart />}
          {categoryVisible && <CategoryBreakdownChart />}
        </div>

          {incomeVisible && <IncomeExpenseChart />}

        <TransactionList />
        <BudgetProgress />
      </div>

      {showSettings && <SettingsPanel />}
    </Layout>
  );
}

export default App;
