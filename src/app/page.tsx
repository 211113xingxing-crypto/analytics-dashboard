"use client";

import { Sidebar } from "@/components/Sidebar";
import { MetricCard } from "@/components/MetricCard";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { UsersChart } from "@/components/charts/UsersChart";
import { CategoryChart } from "@/components/charts/CategoryChart";
import { generateRevenueData, generateSales, generateCategoryData } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  const revenueData = generateRevenueData();
  const sales = generateSales();
  const categoryData = generateCategoryData();

  const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
  const totalUsers = revenueData.reduce((s, d) => s + d.users, 0);
  const totalOrders = revenueData.reduce((s, d) => s + d.orders, 0);
  const avgRevenue = totalRevenue / revenueData.length;

  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold">Overview</h1>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">Your business performance at a glance</p>
          </div>

          {/* Metrics */}
          <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard title="Total Revenue" value={formatCurrency(totalRevenue)} change={12.5} icon="💰" />
            <MetricCard title="New Users" value={totalUsers.toLocaleString()} change={8.2} icon="👥" />
            <MetricCard title="Total Orders" value={totalOrders.toLocaleString()} change={-3.1} icon="📦" />
            <MetricCard title="Avg. Order" value={formatCurrency(avgRevenue)} change={5.7} icon="📈" />
          </div>

          {/* Charts */}
          <div className="mb-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h3 className="mb-6 text-sm font-semibold">Revenue</h3>
              <RevenueChart data={revenueData} />
            </div>
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h3 className="mb-6 text-sm font-semibold">New Users</h3>
              <UsersChart data={revenueData} />
            </div>
          </div>

          {/* Category + Recent Sales */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h3 className="mb-4 text-sm font-semibold">Customer Segments</h3>
              <CategoryChart data={categoryData} />
              <div className="mt-4 space-y-2">
                {categoryData.map((c) => (
                  <div key={c.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full" style={{ background: c.color }} />
                      <span className="text-[var(--color-text-muted)]">{c.name}</span>
                    </div>
                    <span className="font-medium">{c.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:col-span-2">
              <h3 className="mb-4 text-sm font-semibold">Recent Orders</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--color-border)] text-left text-[var(--color-text-muted)]">
                      <th className="pb-3 font-medium">Order</th>
                      <th className="pb-3 font-medium">Customer</th>
                      <th className="pb-3 font-medium">Amount</th>
                      <th className="pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sales.slice(0, 10).map((sale) => (
                      <tr key={sale.id} className="border-b border-[var(--color-border)] last:border-0">
                        <td className="py-3 font-mono text-xs">{sale.id}</td>
                        <td className="py-3">
                          <p>{sale.customer}</p>
                          <p className="text-xs text-[var(--color-text-muted)]">{sale.email}</p>
                        </td>
                        <td className="py-3 font-mono">{formatCurrency(sale.amount)}</td>
                        <td className="py-3">
                          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            sale.status === "completed" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" :
                            sale.status === "pending" ? "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300" :
                            "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                          }`}>
                            {sale.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
