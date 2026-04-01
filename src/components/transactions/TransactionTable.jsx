import { useState } from 'react';
import { Edit3, Trash2, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { CATEGORY_COLORS } from '../../data/mockData';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';
import './TransactionTable.css';

export default function TransactionTable({ onEdit }) {
  const { filteredTransactions, role, deleteTransaction } = useApp();
  const [deletingId, setDeletingId] = useState(null);
  const isAdmin = role === 'admin';

  const handleDelete = (id) => {
    setDeletingId(id);
    setTimeout(() => {
      deleteTransaction(id);
      setDeletingId(null);
    }, 300);
  };

  if (filteredTransactions.length === 0) {
    return (
      <EmptyState
        title="No transactions found"
        message="Try adjusting your filters or add a new transaction."
      />
    );
  }

  return (
    <div className="tx-table-wrapper">
      <div className="tx-table__info">
        <span className="tx-table__count">
          Showing <strong>{filteredTransactions.length}</strong> transactions
        </span>
      </div>

      {/* Desktop Table */}
      <table className="tx-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Category</th>
            <th>Type</th>
            <th className="tx-table__align-right">Amount</th>
            {isAdmin && <th className="tx-table__align-center">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.map((tx, i) => (
            <tr
              key={tx.id}
              className={`tx-table__row animate-fade-in-up stagger-${Math.min(i + 1, 6)} ${deletingId === tx.id ? 'tx-table__row--deleting' : ''}`}
            >
              <td className="tx-table__date">{formatDate(tx.date)}</td>
              <td className="tx-table__desc">{tx.description}</td>
              <td>
                <Badge color={CATEGORY_COLORS[tx.category]}>{tx.category}</Badge>
              </td>
              <td>
                <Badge variant={tx.type === 'income' ? 'income' : 'expense'} className={`badge--${tx.type}`}>
                  {tx.type === 'income' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {tx.type}
                </Badge>
              </td>
              <td className={`tx-table__amount tx-table__amount--${tx.type}`}>
                {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
              </td>
              {isAdmin && (
                <td className="tx-table__actions">
                  <button className="tx-table__action-btn" onClick={() => onEdit(tx)} title="Edit">
                    <Edit3 size={14} />
                  </button>
                  <button
                    className="tx-table__action-btn tx-table__action-btn--danger"
                    onClick={() => handleDelete(tx.id)}
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile Cards */}
      <div className="tx-cards-mobile">
        {filteredTransactions.map((tx, i) => (
          <div
            key={tx.id}
            className={`tx-card-mobile animate-fade-in-up stagger-${Math.min(i + 1, 6)} ${deletingId === tx.id ? 'tx-table__row--deleting' : ''}`}
          >
            <div className="tx-card-mobile__top">
              <div className="tx-card-mobile__info">
                <span className="tx-card-mobile__desc">{tx.description}</span>
                <span className="tx-card-mobile__meta">{tx.category} · {formatDate(tx.date)}</span>
              </div>
              <span className={`tx-card-mobile__amount tx-table__amount--${tx.type}`}>
                {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
              </span>
            </div>
            {isAdmin && (
              <div className="tx-card-mobile__actions">
                <button className="tx-table__action-btn" onClick={() => onEdit(tx)}>
                  <Edit3 size={14} /> Edit
                </button>
                <button className="tx-table__action-btn tx-table__action-btn--danger" onClick={() => handleDelete(tx.id)}>
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
