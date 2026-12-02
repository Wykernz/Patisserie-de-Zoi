import { DollarSign, ShoppingBag, TrendingUp, Wallet } from 'lucide-react';
import { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { Spinner } from '../components/ui/Spinner.jsx';
import { ExpenseBreakdownChart } from '../features/dashboard/components/ExpenseBreakdownChart.jsx';
import { KpiCard } from '../features/dashboard/components/KpiCard.jsx';
import { LowStockList } from '../features/dashboard/components/LowStockList.jsx';
import { PeriodFilter } from '../features/dashboard/components/PeriodFilter.jsx';
import { RecentOrdersTable } from '../features/dashboard/components/RecentOrdersTable.jsx';
import { SalesVsExpensesChart } from '../features/dashboard/components/SalesVsExpensesChart.jsx';
import { TopProductsList } from '../features/dashboard/components/TopProductsList.jsx';
import { useDashboardSummary } from '../features/dashboard/hooks/useDashboardSummary.js';
import { formatPercent, formatPeso } from '../lib/formatters.js';

export default function DashboardPage() {
  const [period, setPeriod] = useState('30d');
  const { data, isLoading, isError, error } = useDashboardSummary(period);

  return (
    <PageLayout title="Dashboard">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-stone-900">Business Overview</h2>
            <p className="text-xs text-stone-500">
              Track total sales, ingredient costs, operating expenses, and net profit
            </p>
          </div>
          <PeriodFilter value={period} onChange={setPeriod} />
        </div>

        {isLoading && <Spinner label="Loading bakery metrics..." />}

        {isError && (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error.message}
          </div>
        )}

        {data && (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <KpiCard
                title="Total Sales"
                value={formatPeso(data.kpis.totalSalesCents)}
                subtitle={`${data.kpis.orderCount} active/completed orders`}
                icon={DollarSign}
                tone="bakery"
              />
              <KpiCard
                title="Gross Profit"
                value={formatPeso(data.kpis.grossProfitCents)}
                subtitle={`COGS: ${formatPeso(data.kpis.cogsCents)}`}
                icon={ShoppingBag}
                tone="success"
              />
              <KpiCard
                title="Operating Expenses"
                value={formatPeso(data.kpis.operatingExpensesCents)}
                subtitle="Rent, utilities, packaging, etc."
                icon={Wallet}
                tone="warning"
              />
              <KpiCard
                title="Net Profit"
                value={formatPeso(data.kpis.netProfitCents)}
                subtitle={`Net margin: ${formatPercent(data.kpis.profitMarginPercent)}`}
                icon={TrendingUp}
                tone={data.kpis.netProfitCents >= 0 ? 'success' : 'danger'}
              />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <SalesVsExpensesChart series={data.salesVsExpenses} />
              </div>
              <ExpenseBreakdownChart breakdown={data.expenseBreakdown} />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <TopProductsList products={data.topProducts} />
              <LowStockList items={data.lowStockItems} />
            </div>

            <RecentOrdersTable orders={data.recentOrders} />
          </>
        )}
      </div>
    </PageLayout>
  );
}