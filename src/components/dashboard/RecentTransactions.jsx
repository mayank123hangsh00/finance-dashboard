import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';
import Card from '../common/Card';
import './RecentTransactions.css';

export default function RecentTransactions() {
  const { transactions, setSection } = useApp();

  // Get 6 most recent transactions
  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  return (
    <Card className="recent-tx animate-fade-in-up stagger-4">
      <div className="chart-header">
        <div>
          <h3 className="chart-header__title">Recent Transactions</h3>
          <p className="chart-header__subtitle">Latest financial activity</p>
        </div>
        <button className="recent-tx__view-all" onClick={() => setSection('transactions')}>
          View All
        </button>
      </div>

      <div className="recent-tx__list">
        {recent.map((tx, i) => (
          <div key={tx.id} className={`recent-tx__item animate-fade-in-up stagger-${i + 1}`}>
            <div
              className="recent-tx__cat-dot"
              style={{ background: CATEGORY_COLORS[tx.category] || '#64748b' }}
            />
            <div className="recent-tx__info">
              <span className="recent-tx__desc">{tx.description}</span>
              <span className="recent-tx__meta">{tx.category} · {formatDate(tx.date)}</span>
            </div>
            <div className={`recent-tx__amount recent-tx__amount--${tx.type}`}>
              {tx.type === 'income' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
