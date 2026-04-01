import InsightCards from './InsightCards';
import MonthlyComparison from './MonthlyComparison';
import TopExpenses from './TopExpenses';
import './InsightsSection.css';

export default function InsightsSection() {
  return (
    <div className="insights-section">
      <InsightCards />

      <div className="insights-section__charts">
        <MonthlyComparison />
        <TopExpenses />
      </div>
    </div>
  );
}
