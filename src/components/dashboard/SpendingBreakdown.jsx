import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';
import Card from '../common/Card';
import './SpendingBreakdown.css';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const data = payload[0];
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{data.name}</p>
      <div className="chart-tooltip__row">
        <span className="chart-tooltip__dot" style={{ background: data.payload.fill }} />
        <span>Spent:</span>
        <strong>{formatCurrency(data.value)}</strong>
      </div>
      <div className="chart-tooltip__row">
        <span>Count:</span>
        <strong>{data.payload.count}</strong>
      </div>
    </div>
  );
}

export default function SpendingBreakdown() {
  const { spendingByCategory, totals } = useApp();

  const chartData = spendingByCategory.map(item => ({
    name: item.category,
    value: item.total,
    count: item.count,
    fill: CATEGORY_COLORS[item.category] || '#64748b',
  }));

  return (
    <Card className="spending-breakdown animate-fade-in-up stagger-3">
      <div className="chart-header">
        <div>
          <h3 className="chart-header__title">Spending Breakdown</h3>
          <p className="chart-header__subtitle">Expenses by category</p>
        </div>
      </div>

      <div className="spending-breakdown__content">
        <div className="spending-breakdown__chart">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="spending-breakdown__center-label">
            <span className="spending-breakdown__center-value">{formatCurrency(totals.expenses)}</span>
            <span className="spending-breakdown__center-text">Total Spent</span>
          </div>
        </div>

        <div className="spending-breakdown__legend">
          {chartData.slice(0, 6).map((item, i) => (
            <div key={i} className="spending-breakdown__legend-item">
              <span className="spending-breakdown__legend-dot" style={{ background: item.fill }} />
              <span className="spending-breakdown__legend-label">{item.name}</span>
              <span className="spending-breakdown__legend-value">{formatCurrency(item.value)}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
