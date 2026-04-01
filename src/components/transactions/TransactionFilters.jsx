import { Search, X, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import Button from '../common/Button';
import './TransactionFilters.css';

export default function TransactionFilters() {
  const { filters, setFilter, resetFilters } = useApp();

  const categoryList = Object.values(CATEGORIES);
  const hasActiveFilters = filters.search || filters.category !== 'all' || filters.type !== 'all' || filters.dateRange.start || filters.dateRange.end;

  const activeFilterCount = [
    filters.search,
    filters.category !== 'all',
    filters.type !== 'all',
    filters.dateRange.start || filters.dateRange.end,
  ].filter(Boolean).length;

  return (
    <div className="tx-filters animate-fade-in-up">
      {/* Search */}
      <div className="tx-filters__search">
        <Search size={16} className="tx-filters__search-icon" />
        <input
          type="text"
          className="tx-filters__search-input"
          placeholder="Search transactions..."
          value={filters.search}
          onChange={(e) => setFilter({ search: e.target.value })}
        />
        {filters.search && (
          <button className="tx-filters__search-clear" onClick={() => setFilter({ search: '' })}>
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filter Row */}
      <div className="tx-filters__row">
        <div className="tx-filters__group">
          <SlidersHorizontal size={14} />
          <span className="tx-filters__label">Filters</span>
          {activeFilterCount > 0 && (
            <span className="tx-filters__count">{activeFilterCount}</span>
          )}
        </div>

        {/* Type toggle */}
        <div className="tx-filters__pills">
          {['all', 'income', 'expense'].map(type => (
            <button
              key={type}
              className={`tx-filters__pill ${filters.type === type ? 'tx-filters__pill--active' : ''}`}
              onClick={() => setFilter({ type })}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {/* Category */}
        <select
          className="tx-filters__select"
          value={filters.category}
          onChange={(e) => setFilter({ category: e.target.value })}
        >
          <option value="all">All Categories</option>
          {categoryList.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        {/* Sort */}
        <div className="tx-filters__sort-group">
          <ArrowUpDown size={14} />
          <select
            className="tx-filters__select tx-filters__select--sort"
            value={filters.sortBy}
            onChange={(e) => setFilter({ sortBy: e.target.value })}
          >
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
            <option value="category">Sort by Category</option>
          </select>
          <button
            className="tx-filters__sort-order"
            onClick={() => setFilter({ sortOrder: filters.sortOrder === 'desc' ? 'asc' : 'desc' })}
            title={filters.sortOrder === 'desc' ? 'Descending' : 'Ascending'}
          >
            {filters.sortOrder === 'desc' ? '↓' : '↑'}
          </button>
        </div>

        {/* Date range */}
        <div className="tx-filters__date-range">
          <input
            type="date"
            className="tx-filters__date-input"
            value={filters.dateRange.start}
            onChange={(e) => setFilter({ dateRange: { ...filters.dateRange, start: e.target.value } })}
            placeholder="From"
          />
          <span className="tx-filters__date-sep">–</span>
          <input
            type="date"
            className="tx-filters__date-input"
            value={filters.dateRange.end}
            onChange={(e) => setFilter({ dateRange: { ...filters.dateRange, end: e.target.value } })}
            placeholder="To"
          />
        </div>

        {/* Reset */}
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            Clear All
          </Button>
        )}
      </div>
    </div>
  );
}
