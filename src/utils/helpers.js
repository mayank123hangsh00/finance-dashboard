export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const formatMonth = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    month: 'short',
    year: 'numeric',
  });
};

export const formatShortMonth = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { month: 'short' });
};

export const calculateTotals = (transactions) => {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  return {
    income,
    expenses,
    balance: income - expenses,
    count: transactions.length,
  };
};

export const groupByCategory = (transactions) => {
  const groups = {};
  transactions.forEach(t => {
    if (!groups[t.category]) {
      groups[t.category] = { category: t.category, total: 0, count: 0 };
    }
    groups[t.category].total += t.amount;
    groups[t.category].count += 1;
  });
  return Object.values(groups).sort((a, b) => b.total - a.total);
};

export const groupByMonth = (transactions) => {
  const groups = {};
  transactions.forEach(t => {
    const monthKey = t.date.substring(0, 7); // YYYY-MM
    if (!groups[monthKey]) {
      groups[monthKey] = { month: monthKey, income: 0, expenses: 0, balance: 0 };
    }
    if (t.type === 'income') {
      groups[monthKey].income += t.amount;
    } else {
      groups[monthKey].expenses += t.amount;
    }
    groups[monthKey].balance = groups[monthKey].income - groups[monthKey].expenses;
  });
  return Object.values(groups).sort((a, b) => a.month.localeCompare(b.month));
};

export const getCumulativeBalance = (transactions) => {
  const monthly = groupByMonth(transactions);
  let cumulative = 0;
  return monthly.map(m => {
    cumulative += m.income - m.expenses;
    return {
      month: formatShortMonth(m.month + '-01'),
      fullMonth: formatMonth(m.month + '-01'),
      income: m.income,
      expenses: m.expenses,
      balance: cumulative,
    };
  });
};

export const getHighestSpendingCategory = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const grouped = groupByCategory(expenses);
  return grouped.length > 0 ? grouped[0] : null;
};

export const getInsights = (transactions) => {
  const totals = calculateTotals(transactions);
  const expenses = transactions.filter(t => t.type === 'expense');
  const monthly = groupByMonth(transactions);
  const categoryGroups = groupByCategory(expenses);

  const highestCategory = categoryGroups.length > 0 ? categoryGroups[0] : null;

  const dates = [...new Set(expenses.map(t => t.date))];
  const avgDaily = dates.length > 0 ? totals.expenses / dates.length : 0;

  const savingsRate = totals.income > 0
    ? ((totals.income - totals.expenses) / totals.income) * 100
    : 0;

  const lastTwo = monthly.slice(-2);
  let monthlyChange = null;
  if (lastTwo.length === 2) {
    const prev = lastTwo[0].expenses;
    const curr = lastTwo[1].expenses;
    monthlyChange = prev > 0 ? ((curr - prev) / prev) * 100 : 0;
  }

  const topExpenses = [...expenses].sort((a, b) => b.amount - a.amount).slice(0, 5);

  const mostFrequent = categoryGroups.length > 0
    ? categoryGroups.reduce((a, b) => a.count > b.count ? a : b)
    : null;

  return {
    highestCategory,
    avgDaily,
    savingsRate,
    monthlyChange,
    topExpenses,
    mostFrequent,
    totalCategories: categoryGroups.length,
    monthlyData: monthly,
  };
};

export const filterTransactions = (transactions, filters) => {
  let result = [...transactions];

  if (filters.search) {
    const search = filters.search.toLowerCase();
    result = result.filter(t =>
      t.description.toLowerCase().includes(search) ||
      t.category.toLowerCase().includes(search)
    );
  }

  if (filters.category && filters.category !== 'all') {
    result = result.filter(t => t.category === filters.category);
  }

  if (filters.type && filters.type !== 'all') {
    result = result.filter(t => t.type === filters.type);
  }

  if (filters.dateRange?.start) {
    result = result.filter(t => t.date >= filters.dateRange.start);
  }
  if (filters.dateRange?.end) {
    result = result.filter(t => t.date <= filters.dateRange.end);
  }

  const sortKey = filters.sortBy || 'date';
  const sortOrder = filters.sortOrder || 'desc';
  result.sort((a, b) => {
    let cmp = 0;
    if (sortKey === 'date') cmp = a.date.localeCompare(b.date);
    else if (sortKey === 'amount') cmp = a.amount - b.amount;
    else if (sortKey === 'category') cmp = a.category.localeCompare(b.category);
    else if (sortKey === 'description') cmp = a.description.localeCompare(b.description);
    return sortOrder === 'asc' ? cmp : -cmp;
  });

  return result;
};

export const exportToCSV = (transactions) => {
  const headers = ['Date', 'Description', 'Amount', 'Category', 'Type'];
  const rows = transactions.map(t =>
    [t.date, `"${t.description}"`, t.amount, t.category, t.type].join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  downloadFile(csv, 'transactions.csv', 'text/csv');
};

export const exportToJSON = (transactions) => {
  const json = JSON.stringify(transactions, null, 2);
  downloadFile(json, 'transactions.json', 'application/json');
};

const downloadFile = (content, filename, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

export const generateId = () => {
  return Date.now() + Math.random().toString(36).substring(2, 9);
};
