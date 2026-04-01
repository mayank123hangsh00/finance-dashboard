import { useState } from 'react';
import { Plus, Download, FileText, FileJson } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { exportToCSV, exportToJSON } from '../../utils/helpers';
import TransactionFilters from './TransactionFilters';
import TransactionTable from './TransactionTable';
import AddTransactionModal from './AddTransactionModal';
import Button from '../common/Button';
import Card from '../common/Card';
import './TransactionsSection.css';

export default function TransactionsSection() {
  const { role, filteredTransactions } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [exportOpen, setExportOpen] = useState(false);
  const isAdmin = role === 'admin';

  const handleEdit = (tx) => {
    setEditingTx(tx);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingTx(null);
  };

  return (
    <div className="transactions-section">
      {/* Action Bar */}
      <div className="transactions-section__actions">
        {isAdmin && (
          <Button variant="primary" icon={Plus} onClick={() => setModalOpen(true)}>
            Add Transaction
          </Button>
        )}

        <div className="transactions-section__export-wrapper">
          <Button variant="secondary" icon={Download} onClick={() => setExportOpen(!exportOpen)}>
            Export
          </Button>
          {exportOpen && (
            <div className="transactions-section__export-menu">
              <button className="export-menu__item" onClick={() => { exportToCSV(filteredTransactions); setExportOpen(false); }}>
                <FileText size={14} /> Export as CSV
              </button>
              <button className="export-menu__item" onClick={() => { exportToJSON(filteredTransactions); setExportOpen(false); }}>
                <FileJson size={14} /> Export as JSON
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <TransactionFilters />

      {/* Table */}
      <Card className="transactions-section__table-card">
        <TransactionTable onEdit={handleEdit} />
      </Card>

      {/* Add/Edit Modal */}
      {isAdmin && (
        <AddTransactionModal
          isOpen={modalOpen}
          onClose={handleCloseModal}
          editingTransaction={editingTx}
        />
      )}
    </div>
  );
}
