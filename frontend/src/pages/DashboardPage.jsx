import { DollarSign, ShoppingBag, TrendingUp, Wallet } from 'lucide-react';
import { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout.jsx';
import { ExpenseBreakdownChart } from '../features/dashboard/components/ExpenseBreakdownChart.jsx';
import { KpiCard } from '../features/dashboard/components/KpiCard.jsx';
import { LowStockList } from '../features/dashboard/components/LowStockList.jsx';
import { PeriodFilter } from '../features/dashboard/components/PeriodFilter.jsx';
import { RecentOrdersTable } from '../features/dashboard/components/RecentOrdersTable.jsx';
import { SalesVsExpensesChart } from '../features/dashboard/components/SalesVsExpensesChart.jsx';
import { TopProductsList } from '../features/dashboard/components/TopProductsList.jsx';
import { useDashboardSummary } from '../features/dashboard/hooks/useDashboardSummary.js';
import { formatPercent, formatPeso } from '../lib/formatters.js';

function DashboardSkeleton() {
  return (
    <div
      className="space-y-6"
      aria-busy="true"
      aria-label="Loading bakery metrics"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {['sales', 'gross', 'expenses', 'net'].map((cardId) => (
          <div
            key={cardId}
            className="h-28 rounded-2xl border border-cream-200 bg-[#FFFDF9] p-5 shadow-soft"
          >
            <div className="skeleton-shimmer h-3 w-24 rounded-full" />
            <div className="skeleton-shimmer mt-4 h-7 w-32 rounded-lg" />
            <div className="skeleton-shimmer mt-2 h-3 w-28 rounded-full" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="skeleton-shimmer h-72 rounded-2xl border border-cream-200 lg:col-span-2" />
        <div className="skeleton-shimmer h-72 rounded-2xl border border-cream-200" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [period, setPeriod] = useState('30d');
  const { data, isLoading, isError, error } = useDashboardSummary(period);

  return (
    <PageLayout title="Dashboard">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-espresso-900">
              Business Overview
            </h2>
            <p className="text-xs text-espresso-600">
              Track total sales, ingredient costs, operating expenses, and net
              profit
            </p>
          </div>
          <PeriodFilter value={period} onChange={setPeriod} />
        </div>

        {isLoading && <DashboardSkeleton />}

        {isError && (
          <div className="animate-fade-in rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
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
                delayMs={0}
              />
              <KpiCard
                title="Gross Profit"
                value={formatPeso(data.kpis.grossProfitCents)}
                subtitle={`COGS: ${formatPeso(data.kpis.cogsCents)}`}
                icon={ShoppingBag}
                tone="success"
                delayMs={60}
              />
              <KpiCard
                title="Operating Expenses"
                value={formatPeso(data.kpis.operatingExpensesCents)}
                subtitle="Rent, utilities, packaging, etc."
                icon={Wallet}
                tone="warning"
                delayMs={120}
              />
              <KpiCard
                title="Net Profit"
                value={formatPeso(data.kpis.netProfitCents)}
                subtitle={`Net margin: ${formatPercent(data.kpis.profitMarginPercent)}`}
                icon={TrendingUp}
                tone={data.kpis.netProfitCents >= 0 ? 'success' : 'danger'}
                delayMs={180}
              />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div
                className="animate-fade-up lg:col-span-2"
                style={{ animationDelay: '200ms' }}
              >
                <SalesVsExpensesChart series={data.salesVsExpenses} />
              </div>
              <div
                className="animate-fade-up"
                style={{ animationDelay: '260ms' }}
              >
                <ExpenseBreakdownChart breakdown={data.expenseBreakdown} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div
                className="animate-fade-up"
                style={{ animationDelay: '300ms' }}
              >
                <TopProductsList products={data.topProducts} />
              </div>
              <div
                className="animate-fade-up"
                style={{ animationDelay: '340ms' }}
              >
                <LowStockList items={data.lowStockItems} />
              </div>
            </div>

            <div
              className="animate-fade-up"
              style={{ animationDelay: '380ms' }}
            >
              <RecentOrdersTable orders={data.recentOrders} />
            </div>
          </>
        )}
      </div>
    </PageLayout>
  );
}
