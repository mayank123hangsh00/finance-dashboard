import { createContext, useContext, useReducer, useEffect, useMemo } from 'react';
import { appReducer, initialFilters, ActionTypes } from './reducer';
import { initialTransactions } from '../data/mockData';
import { filterTransactions, calculateTotals, getInsights, getCumulativeBalance, groupByCategory } from '../utils/helpers';

const AppContext = createContext(null);

const STORAGE_KEY = 'finDash_state';

const loadInitialState = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        transactions: parsed.transactions || initialTransactions,
        role: parsed.role || 'admin',
        theme: parsed.theme || 'dark',
        activeSection: 'dashboard',
        filters: { ...initialFilters },
      };
    }
  } catch {
    // ignore
  }
  return {
    transactions: initialTransactions,
    role: 'admin',
    theme: 'dark',
    activeSection: 'dashboard',
    filters: { ...initialFilters },
  };
};

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, null, loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        transactions: state.transactions,
        role: state.role,
        theme: state.theme,
      }));
    } catch {
      // storage unavailable
    }
  }, [state.transactions, state.role, state.theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  const filteredTransactions = useMemo(
    () => filterTransactions(state.transactions, state.filters),
    [state.transactions, state.filters]
  );

  const totals = useMemo(
    () => calculateTotals(state.transactions),
    [state.transactions]
  );

  const insights = useMemo(
    () => getInsights(state.transactions),
    [state.transactions]
  );

  const balanceTrend = useMemo(
    () => getCumulativeBalance(state.transactions),
    [state.transactions]
  );

  const spendingByCategory = useMemo(
    () => groupByCategory(state.transactions.filter(t => t.type === 'expense')),
    [state.transactions]
  );

  const actions = useMemo(() => ({
    setRole: (role) => dispatch({ type: ActionTypes.SET_ROLE, payload: role }),
    setTheme: (theme) => dispatch({ type: ActionTypes.SET_THEME, payload: theme }),
    toggleTheme: () => dispatch({ type: ActionTypes.SET_THEME, payload: state.theme === 'dark' ? 'light' : 'dark' }),
    setSection: (section) => dispatch({ type: ActionTypes.SET_SECTION, payload: section }),
    setFilter: (filter) => dispatch({ type: ActionTypes.SET_FILTER, payload: filter }),
    resetFilters: () => dispatch({ type: ActionTypes.RESET_FILTERS }),
    addTransaction: (tx) => dispatch({ type: ActionTypes.ADD_TRANSACTION, payload: tx }),
    editTransaction: (tx) => dispatch({ type: ActionTypes.EDIT_TRANSACTION, payload: tx }),
    deleteTransaction: (id) => dispatch({ type: ActionTypes.DELETE_TRANSACTION, payload: id }),
  }), [state.theme]);

  const value = {
    ...state,
    filteredTransactions,
    totals,
    insights,
    balanceTrend,
    spendingByCategory,
    ...actions,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

export default AppContext;
