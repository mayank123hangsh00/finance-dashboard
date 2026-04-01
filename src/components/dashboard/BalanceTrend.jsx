import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/helpers';
import Card from '../common/Card';
import './BalanceTrend.css';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{payload[0]?.payload?.fullMonth || label}</p>
      <div className="chart-tooltip__row">
        <span className="chart-tooltip__dot" style={{ background: '#14b8a6' }} />
        <span>Balance:</span>
        <strong>{formatCurrency(payload[0]?.value || 0)}</strong>
      </div>
      {payload[0]?.payload?.income !== undefined && (
        <div className="chart-tooltip__row">
          <span className="chart-tooltip__dot" style={{ background: '#34d399' }} />
          <span>Income:</span>
          <strong>{formatCurrency(payload[0]?.payload?.income)}</strong>
        </div>
      )}
      {payload[0]?.payload?.expenses !== undefined && (
        <div className="chart-tooltip__row">
          <span className="chart-tooltip__dot" style={{ background: '#f87171' }} />
          <span>Expenses:</span>
          <strong>{formatCurrency(payload[0]?.payload?.expenses)}</strong>
        </div>
      )}
    </div>
  );
}

export default function BalanceTrend() {
  const { balanceTrend } = useApp();

  return (
    <Card className="balance-trend animate-fade-in-up stagger-2">
      <div className="chart-header">
        <div>
          <h3 className="chart-header__title">Balance Trend</h3>
          <p className="chart-header__subtitle">Cumulative balance over time</p>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={balanceTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
              </linearGradient>
            </defs>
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
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#14b8a6"
              strokeWidth={2.5}
              fill="url(#balanceGradient)"
              dot={{ r: 4, fill: '#14b8a6', stroke: 'var(--bg-card)', strokeWidth: 2 }}
              activeDot={{ r: 6, stroke: '#14b8a6', strokeWidth: 2, fill: 'var(--bg-card)' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
