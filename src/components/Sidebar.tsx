"use client";

import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: "⌂", label: "Overview", active: true },
  { icon: "📊", label: "Analytics" },
  { icon: "👥", label: "Customers" },
  { icon: "📦", label: "Orders" },
  { icon: "⚙", label: "Settings" },
];

export function Sidebar() {
  return (
    <aside className="flex h-screen w-56 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface-alt)]">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
        <span className="text-sm font-bold tracking-tight">Metrics</span>
        <ThemeToggle />
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              "flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2 text-sm transition-colors",
              item.active
                ? "bg-[var(--color-accent)] text-white"
                : "text-[var(--color-text)] hover:bg-[var(--color-surface)]",
            )}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
