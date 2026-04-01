import SummaryCards from './SummaryCards';
import BalanceTrend from './BalanceTrend';
import SpendingBreakdown from './SpendingBreakdown';
import RecentTransactions from './RecentTransactions';
import './DashboardSection.css';

export default function DashboardSection() {
  return (
    <div className="dashboard-section">
      <SummaryCards />

      <div className="dashboard-section__charts">
        <BalanceTrend />
        <SpendingBreakdown />
      </div>

      <div className="dashboard-section__bottom">
        <RecentTransactions />
      </div>
    </div>
  );
}
