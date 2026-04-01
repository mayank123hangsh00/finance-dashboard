import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/layout/Layout';
import DashboardSection from './components/dashboard/DashboardSection';
import TransactionsSection from './components/transactions/TransactionsSection';
import InsightsSection from './components/insights/InsightsSection';

function AppContent() {
  const { activeSection } = useApp();

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return <DashboardSection />;
      case 'transactions': return <TransactionsSection />;
      case 'insights': return <InsightsSection />;
      default: return <DashboardSection />;
    }
  };

  return (
    <Layout>
      {renderSection()}
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
