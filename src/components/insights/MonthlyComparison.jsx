import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useApp } from '../../context/AppContext';
import { formatCurrency, formatShortMonth } from '../../utils/helpers';
import Card from '../common/Card';
import './MonthlyComparison.css';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      {payload.map((item, i) => (
        <div key={i} className="chart-tooltip__row">
          <span className="chart-tooltip__dot" style={{ background: item.color }} />
          <span>{item.name}:</span>
          <strong>{formatCurrency(item.value)}</strong>
        </div>
      ))}
    </div>
  );
}

function CustomLegend({ payload }) {
  return (
    <div className="monthly-legend">
      {payload.map((entry, i) => (
        <div key={i} className="monthly-legend__item">
          <span className="monthly-legend__dot" style={{ background: entry.color }} />
          <span>{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function MonthlyComparison() {
  const { insights } = useApp();

  const chartData = insights.monthlyData.map(m => ({
    month: formatShortMonth(m.month + '-01'),
    Income: m.income,
    Expenses: m.expenses,
  }));

  return (
    <Card className="monthly-comparison animate-fade-in-up stagger-3">
      <div className="chart-header">
        <div>
          <h3 className="chart-header__title">Monthly Comparison</h3>
          <p className="chart-header__subtitle">Income vs Expenses by month</p>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }}
              tickFormatter={(val) => `₹${Math.round(val / 1000)}k`}
              dx={-8}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
            <Bar dataKey="Income" fill="#34d399" radius={[4, 4, 0, 0]} maxBarSize={32} />
            <Bar dataKey="Expenses" fill="#f87171" radius={[4, 4, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
