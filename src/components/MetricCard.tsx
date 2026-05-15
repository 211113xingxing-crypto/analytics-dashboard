import { formatPercent } from "@/lib/utils";

export function MetricCard({
  title,
  value,
  change,
  icon,
}: {
  title: string;
  value: string;
  change: number;
  icon: string;
}) {
  const isPositive = change >= 0;

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
      <div className="flex items-center justify-between">
        <span className="text-sm text-[var(--color-text-muted)]">{title}</span>
        <span className="text-xl">{icon}</span>
      </div>
      <p className="mt-2 text-3xl font-bold">{value}</p>
      <p className={`mt-1 text-sm ${isPositive ? "text-emerald-500" : "text-red-500"}`}>
        {formatPercent(change)} vs last month
      </p>
    </div>
  );
}
