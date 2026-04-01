import { useApp } from '../../context/AppContext';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';
import Card from '../common/Card';
import Badge from '../common/Badge';
import './TopExpenses.css';

export default function TopExpenses() {
  const { insights, totals } = useApp();

  if (!insights.topExpenses || insights.topExpenses.length === 0) {
    return null;
  }

  const maxAmount = insights.topExpenses[0]?.amount || 1;

  return (
    <Card className="top-expenses animate-fade-in-up stagger-4">
      <div className="chart-header">
        <div>
          <h3 className="chart-header__title">Top Expenses</h3>
          <p className="chart-header__subtitle">Largest individual transactions</p>
        </div>
      </div>

      <div className="top-expenses__list">
        {insights.topExpenses.map((tx, i) => (
          <div key={tx.id} className="top-expenses__item">
            <div className="top-expenses__rank">#{i + 1}</div>
            <div className="top-expenses__info">
              <div className="top-expenses__header">
                <span className="top-expenses__desc">{tx.description}</span>
                <span className="top-expenses__amount">{formatCurrency(tx.amount)}</span>
              </div>
              <div className="top-expenses__meta">
                <Badge color={CATEGORY_COLORS[tx.category]} size="sm">{tx.category}</Badge>
                <span className="top-expenses__date">{formatDate(tx.date)}</span>
              </div>
              <div className="top-expenses__bar">
                <div
                  className="top-expenses__bar-fill"
                  style={{
                    width: `${(tx.amount / maxAmount) * 100}%`,
                    background: CATEGORY_COLORS[tx.category] || '#64748b',
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
