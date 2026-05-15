# Metrics — Analytics Dashboard

A beautiful, responsive analytics dashboard with interactive charts, KPIs, and data tables.

## Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Charts:** Recharts (line, area, pie charts)
- **Styling:** Tailwind CSS with custom design tokens
- **Theme:** Light/dark mode

## Features

- Revenue and user growth charts
- KPI metric cards with trend indicators
- Customer segment breakdown (pie chart)
- Recent orders table with status badges
- Responsive sidebar navigation
- Dark/light theme toggle

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── globals.css
│   └── page.tsx          # Dashboard page
├── components/
│   ├── charts/
│   │   ├── RevenueChart.tsx
│   │   ├── UsersChart.tsx
│   │   └── CategoryChart.tsx
│   ├── MetricCard.tsx
│   ├── Sidebar.tsx
│   ├── ThemeProvider.tsx
│   └── ThemeToggle.tsx
└── lib/
    ├── mockData.ts
    └── utils.ts
```
