import { TrendingUp, TrendingDown, PiggyBank, Repeat, BarChart3, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';
import Card from '../common/Card';
import './InsightCards.css';

export default function InsightCards() {
  const { insights, totals } = useApp();

  const insightData = [
    {
      id: 'highest-cat',
      icon: BarChart3,
      label: 'Highest Spending Category',
      value: insights.highestCategory?.category || 'N/A',
      detail: insights.highestCategory
        ? `${formatCurrency(insights.highestCategory.total)} across ${insights.highestCategory.count} transactions`
        : 'No expense data',
      color: insights.highestCategory ? (CATEGORY_COLORS[insights.highestCategory.category] || '#64748b') : '#64748b',
    },
    {
      id: 'avg-daily',
      icon: Repeat,
      label: 'Average Daily Spending',
      value: formatCurrency(insights.avgDaily),
      detail: 'Based on days with transactions',
      color: '#f97316',
    },
    {
      id: 'savings',
      icon: PiggyBank,
      label: 'Savings Rate',
      value: `${insights.savingsRate.toFixed(1)}%`,
      detail: `${formatCurrency(totals.income - totals.expenses)} saved overall`,
      color: insights.savingsRate >= 20 ? '#34d399' : insights.savingsRate >= 0 ? '#fbbf24' : '#f87171',
    },
    {
      id: 'monthly-change',
      icon: insights.monthlyChange !== null && insights.monthlyChange > 0 ? TrendingUp : TrendingDown,
      label: 'Monthly Expense Change',
      value: insights.monthlyChange !== null
        ? `${insights.monthlyChange > 0 ? '+' : ''}${insights.monthlyChange.toFixed(1)}%`
        : 'N/A',
      detail: insights.monthlyChange !== null
        ? (insights.monthlyChange > 0 ? 'Spending increased vs last month' : 'Spending decreased vs last month')
        : 'Need at least 2 months of data',
      color: insights.monthlyChange !== null
        ? (insights.monthlyChange > 0 ? '#f87171' : '#34d399')
        : '#64748b',
    },
    {
      id: 'most-frequent',
      icon: Layers,
      label: 'Most Frequent Category',
      value: insights.mostFrequent?.category || 'N/A',
      detail: insights.mostFrequent
        ? `${insights.mostFrequent.count} transactions`
        : 'No data',
      color: insights.mostFrequent ? (CATEGORY_COLORS[insights.mostFrequent.category] || '#64748b') : '#64748b',
    },
    {
      id: 'categories',
      icon: BarChart3,
      label: 'Active Categories',
      value: insights.totalCategories,
      detail: 'Different spending categories used',
      color: '#a78bfa',
    },
  ];

  return (
    <div className="insight-cards">
      {insightData.map((item, i) => (
        <Card key={item.id} className={`insight-card animate-fade-in-up stagger-${i + 1}`} hover>
          <div className="insight-card__icon" style={{ color: item.color, background: `${item.color}15` }}>
            <item.icon size={22} />
          </div>
          <div className="insight-card__content">
            <span className="insight-card__label">{item.label}</span>
            <span className="insight-card__value" style={{ color: item.color }}>{item.value}</span>
            <span className="insight-card__detail">{item.detail}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}
