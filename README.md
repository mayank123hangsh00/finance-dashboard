# Finance Dashboard

A personal finance dashboard built with React + Vite. Tracks income, expenses, and spending patterns with a clean dark UI.

## Getting Started

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

## What's in it

**Dashboard** — summary cards for balance, income, expenses, and total transactions. Has a balance trend chart over the last 6 months and a donut chart breaking down spending by category.

**Transactions** — full list of all transactions with search, category/type filters, date range, and sorting. Admins can add, edit, or delete entries. Viewers get read-only access.

**Insights** — key metrics like highest spending category, savings rate, avg daily spend, and month-over-month comparison. Also shows a bar chart of income vs expenses per month and a ranked list of top 5 expenses.

## Role switching

There's a dropdown in the sidebar to switch between Admin and Viewer. In Viewer mode, the add/edit/delete actions are hidden. No backend — just frontend state simulation.

## Tech

- React 18 + Vite
- Recharts for graphs
- Lucide React for icons
- Vanilla CSS with CSS variables for theming
- React Context + useReducer for state
- localStorage to persist transactions and preferences between reloads

## Dark / Light mode

Toggle in the sidebar. Theme preference is saved to localStorage.

## Export

On the Transactions page, there's an Export button that lets you download the current filtered list as CSV or JSON.

## Mock data

~69 transactions spanning Nov 2025 to Apr 2026, covering salary, freelance income, and everyday expenses like groceries, transport, bills, etc.
