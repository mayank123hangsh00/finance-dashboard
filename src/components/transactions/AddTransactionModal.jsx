import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import { generateId } from '../../utils/helpers';
import Modal from '../common/Modal';
import Button from '../common/Button';
import './AddTransactionModal.css';

const EMPTY_FORM = {
  description: '',
  amount: '',
  category: Object.values(CATEGORIES)[0],
  type: 'expense',
  date: new Date().toISOString().split('T')[0],
};

export default function AddTransactionModal({ isOpen, onClose, editingTransaction }) {
  const { addTransaction, editTransaction } = useApp();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const isEditing = !!editingTransaction;

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        description: editingTransaction.description,
        amount: String(editingTransaction.amount),
        category: editingTransaction.category,
        type: editingTransaction.type,
        date: editingTransaction.date,
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editingTransaction, isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!form.description.trim()) newErrors.description = 'Description is required';
    if (!form.amount || Number(form.amount) <= 0) newErrors.amount = 'Enter a valid amount';
    if (!form.date) newErrors.date = 'Date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const txData = {
      ...form,
      amount: Number(form.amount),
    };

    if (isEditing) {
      editTransaction({ ...txData, id: editingTransaction.id });
    } else {
      addTransaction({ ...txData, id: generateId() });
    }

    setForm(EMPTY_FORM);
    onClose();
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Edit Transaction' : 'Add Transaction'}>
      <form className="add-tx-form" onSubmit={handleSubmit}>
        {/* Description */}
        <div className="add-tx-form__field">
          <label className="add-tx-form__label">Description</label>
          <input
            className={`add-tx-form__input ${errors.description ? 'add-tx-form__input--error' : ''}`}
            type="text"
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="e.g., Grocery shopping"
          />
          {errors.description && <span className="add-tx-form__error">{errors.description}</span>}
        </div>

        {/* Amount & Date */}
        <div className="add-tx-form__row">
          <div className="add-tx-form__field">
            <label className="add-tx-form__label">Amount (₹)</label>
            <input
              className={`add-tx-form__input ${errors.amount ? 'add-tx-form__input--error' : ''}`}
              type="number"
              min="0"
              step="0.01"
              value={form.amount}
              onChange={(e) => handleChange('amount', e.target.value)}
              placeholder="0.00"
            />
            {errors.amount && <span className="add-tx-form__error">{errors.amount}</span>}
          </div>
          <div className="add-tx-form__field">
            <label className="add-tx-form__label">Date</label>
            <input
              className={`add-tx-form__input ${errors.date ? 'add-tx-form__input--error' : ''}`}
              type="date"
              value={form.date}
              onChange={(e) => handleChange('date', e.target.value)}
            />
            {errors.date && <span className="add-tx-form__error">{errors.date}</span>}
          </div>
        </div>

        {/* Category */}
        <div className="add-tx-form__field">
          <label className="add-tx-form__label">Category</label>
          <select
            className="add-tx-form__input add-tx-form__select"
            value={form.category}
            onChange={(e) => handleChange('category', e.target.value)}
          >
            {Object.values(CATEGORIES).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Type Toggle */}
        <div className="add-tx-form__field">
          <label className="add-tx-form__label">Type</label>
          <div className="add-tx-form__type-toggle">
            <button
              type="button"
              className={`add-tx-form__type-btn ${form.type === 'expense' ? 'add-tx-form__type-btn--expense-active' : ''}`}
              onClick={() => handleChange('type', 'expense')}
            >
              Expense
            </button>
            <button
              type="button"
              className={`add-tx-form__type-btn ${form.type === 'income' ? 'add-tx-form__type-btn--income-active' : ''}`}
              onClick={() => handleChange('type', 'income')}
            >
              Income
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="add-tx-form__actions">
          <Button variant="secondary" onClick={onClose} type="button">Cancel</Button>
          <Button variant="primary" type="submit">
            {isEditing ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
