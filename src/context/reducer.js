export const initialFilters = {
  search: '',
  category: 'all',
  type: 'all',
  dateRange: { start: '', end: '' },
  sortBy: 'date',
  sortOrder: 'desc',
};

export const ActionTypes = {
  SET_ROLE: 'SET_ROLE',
  SET_THEME: 'SET_THEME',
  SET_SECTION: 'SET_SECTION',
  SET_FILTER: 'SET_FILTER',
  RESET_FILTERS: 'RESET_FILTERS',
  ADD_TRANSACTION: 'ADD_TRANSACTION',
  EDIT_TRANSACTION: 'EDIT_TRANSACTION',
  DELETE_TRANSACTION: 'DELETE_TRANSACTION',
  SET_TRANSACTIONS: 'SET_TRANSACTIONS',
};

export const appReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.SET_ROLE:
      return { ...state, role: action.payload };

    case ActionTypes.SET_THEME:
      return { ...state, theme: action.payload };

    case ActionTypes.SET_SECTION:
      return { ...state, activeSection: action.payload };

    case ActionTypes.SET_FILTER:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    case ActionTypes.RESET_FILTERS:
      return { ...state, filters: { ...initialFilters } };

    case ActionTypes.ADD_TRANSACTION:
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case ActionTypes.EDIT_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };

    case ActionTypes.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };

    case ActionTypes.SET_TRANSACTIONS:
      return { ...state, transactions: action.payload };

    default:
      return state;
  }
};
