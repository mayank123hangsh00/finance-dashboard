import { useEffect, useState } from 'react';
import { Wallet, TrendingUp, TrendingDown, ArrowLeftRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/helpers';
import Card from '../common/Card';
import './SummaryCards.css';

function AnimatedNumber({ value, prefix = '' }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const duration = 800;
    const steps = 30;
    const increment = value / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(current + increment, value);
      setDisplay(Math.round(current));
      if (step >= steps) {
        setDisplay(value);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{prefix}{formatCurrency(display)}</span>;
}

const cards = [
  {
    id: 'balance',
    label: 'Total Balance',
    icon: Wallet,
    key: 'balance',
    color: '#14b8a6',
    gradient: 'linear-gradient(135deg, rgba(20, 184, 166, 0.15), rgba(20, 184, 166, 0.05))',
  },
  {
    id: 'income',
    label: 'Total Income',
    icon: TrendingUp,
    key: 'income',
    color: '#34d399',
    gradient: 'linear-gradient(135deg, rgba(52, 211, 153, 0.15), rgba(52, 211, 153, 0.05))',
  },
  {
    id: 'expenses',
    label: 'Total Expenses',
    icon: TrendingDown,
    key: 'expenses',
    color: '#f87171',
    gradient: 'linear-gradient(135deg, rgba(248, 113, 113, 0.15), rgba(248, 113, 113, 0.05))',
  },
  {
    id: 'count',
    label: 'Transactions',
    icon: ArrowLeftRight,
    key: 'count',
    color: '#60a5fa',
    gradient: 'linear-gradient(135deg, rgba(96, 165, 250, 0.15), rgba(96, 165, 250, 0.05))',
  },
];

export default function SummaryCards() {
  const { totals } = useApp();

  return (
    <div className="summary-cards">
      {cards.map((card, i) => (
        <Card
          key={card.id}
          className={`summary-card animate-fade-in-up stagger-${i + 1}`}
          hover
          style={{ background: card.gradient }}
        >
          <div className="summary-card__header">
            <span className="summary-card__label">{card.label}</span>
            <div className="summary-card__icon" style={{ color: card.color, background: `${card.color}15` }}>
              <card.icon size={20} />
            </div>
          </div>
          <div className="summary-card__value" style={{ color: card.key === 'count' ? 'var(--text-primary)' : card.color }}>
            {card.key === 'count' ? (
              totals[card.key]
            ) : (
              <AnimatedNumber value={totals[card.key]} />
            )}
          </div>
          {card.key !== 'count' && (
            <div className="summary-card__bar">
              <div
                className="summary-card__bar-fill"
                style={{
                  width: card.key === 'balance'
                    ? `${Math.min(100, (totals.balance / totals.income) * 100)}%`
                    : card.key === 'income' ? '100%'
                    : `${Math.min(100, (totals.expenses / totals.income) * 100)}%`,
                  background: card.color,
                }}
              />
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}
