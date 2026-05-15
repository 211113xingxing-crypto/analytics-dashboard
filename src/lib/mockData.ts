export interface Sale {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: "completed" | "pending" | "failed";
  date: string;
}

export interface ChartDataPoint {
  date: string;
  revenue: number;
  users: number;
  orders: number;
}

export function generateRevenueData(): ChartDataPoint[] {
  const data: ChartDataPoint[] = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      revenue: Math.floor(5000 + Math.random() * 8000),
      users: Math.floor(20 + Math.random() * 80),
      orders: Math.floor(10 + Math.random() * 50),
    });
  }
  return data;
}

export function generateSales(): Sale[] {
  const names = ["Alice Johnson", "Bob Smith", "Carol Williams", "David Brown", "Eva Martinez", "Frank Lee", "Grace Chen", "Henry Davis"];
  const statuses: Sale["status"][] = ["completed", "completed", "completed", "pending", "failed"];
  const sales: Sale[] = [];

  for (let i = 0; i < 50; i++) {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 30));
    sales.push({
      id: `ORD-${String(i + 1).padStart(4, "0")}`,
      customer: names[Math.floor(Math.random() * names.length)],
      email: `user${i}@example.com`,
      amount: Math.floor(100 + Math.random() * 5000),
      status: statuses[Math.floor(Math.random() * statuses.length)],
      date: date.toISOString(),
    });
  }
  return sales.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function generateCategoryData() {
  return [
    { name: "Enterprise", value: 45, color: "oklch(55% 0.22 260)" },
    { name: "Mid-Market", value: 30, color: "oklch(65% 0.22 200)" },
    { name: "Startup", value: 15, color: "oklch(70% 0.22 140)" },
    { name: "Individual", value: 10, color: "oklch(75% 0.22 40)" },
  ];
}
