export const CATEGORIES = {
  FOOD: 'Food & Dining',
  SHOPPING: 'Shopping',
  TRANSPORT: 'Transport',
  ENTERTAINMENT: 'Entertainment',
  BILLS: 'Bills & Utilities',
  HEALTHCARE: 'Healthcare',
  EDUCATION: 'Education',
  SALARY: 'Salary',
  FREELANCE: 'Freelance',
  INVESTMENTS: 'Investments',
};

export const CATEGORY_COLORS = {
  'Food & Dining': '#f97316',
  'Shopping': '#a78bfa',
  'Transport': '#38bdf8',
  'Entertainment': '#f472b6',
  'Bills & Utilities': '#fbbf24',
  'Healthcare': '#34d399',
  'Education': '#818cf8',
  'Salary': '#22d3ee',
  'Freelance': '#4ade80',
  'Investments': '#fb923c',
};

export const CATEGORY_ICONS = {
  'Food & Dining': 'UtensilsCrossed',
  'Shopping': 'ShoppingBag',
  'Transport': 'Car',
  'Entertainment': 'Gamepad2',
  'Bills & Utilities': 'Zap',
  'Healthcare': 'Heart',
  'Education': 'GraduationCap',
  'Salary': 'Briefcase',
  'Freelance': 'Laptop',
  'Investments': 'TrendingUp',
};

let nextId = 1;
const tx = (date, description, amount, category, type) => ({
  id: nextId++,
  date,
  description,
  amount: Math.round(amount * 100) / 100,
  category,
  type,
});

export const initialTransactions = [
  // Nov 2025
  tx('2025-11-01', 'Monthly Salary', 75000, CATEGORIES.SALARY, 'income'),
  tx('2025-11-03', 'Grocery Store - BigBasket', 3200, CATEGORIES.FOOD, 'expense'),
  tx('2025-11-05', 'Uber Ride to Office', 450, CATEGORIES.TRANSPORT, 'expense'),
  tx('2025-11-07', 'Netflix Subscription', 649, CATEGORIES.ENTERTAINMENT, 'expense'),
  tx('2025-11-08', 'Electricity Bill', 2100, CATEGORIES.BILLS, 'expense'),
  tx('2025-11-10', 'Amazon - Headphones', 4500, CATEGORIES.SHOPPING, 'expense'),
  tx('2025-11-12', 'Freelance Web Project', 15000, CATEGORIES.FREELANCE, 'income'),
  tx('2025-11-14', 'Restaurant Dinner', 1800, CATEGORIES.FOOD, 'expense'),
  tx('2025-11-16', 'Gas Station', 2500, CATEGORIES.TRANSPORT, 'expense'),
  tx('2025-11-20', 'Health Checkup', 3500, CATEGORIES.HEALTHCARE, 'expense'),
  tx('2025-11-22', 'Online Course - Udemy', 1299, CATEGORIES.EDUCATION, 'expense'),
  tx('2025-11-25', 'Mobile Recharge', 599, CATEGORIES.BILLS, 'expense'),
  tx('2025-11-28', 'Mutual Fund SIP', 5000, CATEGORIES.INVESTMENTS, 'expense'),

  // Dec 2025
  tx('2025-12-01', 'Monthly Salary', 75000, CATEGORIES.SALARY, 'income'),
  tx('2025-12-02', 'Swiggy Food Order', 680, CATEGORIES.FOOD, 'expense'),
  tx('2025-12-04', 'Metro Card Recharge', 1000, CATEGORIES.TRANSPORT, 'expense'),
  tx('2025-12-06', 'Spotify Premium', 119, CATEGORIES.ENTERTAINMENT, 'expense'),
  tx('2025-12-08', 'Internet Bill', 1499, CATEGORIES.BILLS, 'expense'),
  tx('2025-12-10', 'Myntra - Winter Jacket', 3200, CATEGORIES.SHOPPING, 'expense'),
  tx('2025-12-12', 'Freelance Logo Design', 8000, CATEGORIES.FREELANCE, 'income'),
  tx('2025-12-15', 'Cafe Coffee Day', 520, CATEGORIES.FOOD, 'expense'),
  tx('2025-12-18', 'Ola Ride', 380, CATEGORIES.TRANSPORT, 'expense'),
  tx('2025-12-20', 'Dental Cleaning', 2000, CATEGORIES.HEALTHCARE, 'expense'),
  tx('2025-12-22', 'Book Purchase', 899, CATEGORIES.EDUCATION, 'expense'),
  tx('2025-12-25', 'Christmas Gifts', 5500, CATEGORIES.SHOPPING, 'expense'),
  tx('2025-12-28', 'Mutual Fund SIP', 5000, CATEGORIES.INVESTMENTS, 'expense'),
  tx('2025-12-30', 'Water Bill', 350, CATEGORIES.BILLS, 'expense'),

  // Jan 2026
  tx('2026-01-01', 'Monthly Salary', 78000, CATEGORIES.SALARY, 'income'),
  tx('2026-01-03', 'Grocery Store - DMart', 2800, CATEGORIES.FOOD, 'expense'),
  tx('2026-01-05', 'Uber Pool', 280, CATEGORIES.TRANSPORT, 'expense'),
  tx('2026-01-07', 'Amazon Prime Renewal', 1499, CATEGORIES.ENTERTAINMENT, 'expense'),
  tx('2026-01-09', 'Electricity Bill', 2400, CATEGORIES.BILLS, 'expense'),
  tx('2026-01-11', 'Flipkart - Shoes', 3800, CATEGORIES.SHOPPING, 'expense'),
  tx('2026-01-13', 'Freelance App Development', 25000, CATEGORIES.FREELANCE, 'income'),
  tx('2026-01-15', 'Zomato Order', 750, CATEGORIES.FOOD, 'expense'),
  tx('2026-01-18', 'Petrol Fill-up', 3000, CATEGORIES.TRANSPORT, 'expense'),
  tx('2026-01-20', 'Eye Checkup & Glasses', 4500, CATEGORIES.HEALTHCARE, 'expense'),
  tx('2026-01-23', 'Coursera Subscription', 3200, CATEGORIES.EDUCATION, 'expense'),
  tx('2026-01-25', 'Mobile Bill', 799, CATEGORIES.BILLS, 'expense'),
  tx('2026-01-28', 'Stock Purchase', 10000, CATEGORIES.INVESTMENTS, 'expense'),

  // Feb 2026
  tx('2026-02-01', 'Monthly Salary', 78000, CATEGORIES.SALARY, 'income'),
  tx('2026-02-03', "Grocery - Nature's Basket", 3600, CATEGORIES.FOOD, 'expense'),
  tx('2026-02-05', 'Rapido Ride', 150, CATEGORIES.TRANSPORT, 'expense'),
  tx('2026-02-07', 'Disney+ Hotstar', 299, CATEGORIES.ENTERTAINMENT, 'expense'),
  tx('2026-02-09', 'Gas Bill', 800, CATEGORIES.BILLS, 'expense'),
  tx('2026-02-11', 'Amazon - Backpack', 2200, CATEGORIES.SHOPPING, 'expense'),
  tx('2026-02-14', "Valentine's Dinner", 3500, CATEGORIES.FOOD, 'expense'),
  tx('2026-02-16', 'Freelance UI Design', 12000, CATEGORIES.FREELANCE, 'income'),
  tx('2026-02-18', 'Cab to Airport', 1200, CATEGORIES.TRANSPORT, 'expense'),
  tx('2026-02-20', 'Pharmacy', 1500, CATEGORIES.HEALTHCARE, 'expense'),
  tx('2026-02-22', 'Workshop Fee', 2500, CATEGORIES.EDUCATION, 'expense'),
  tx('2026-02-25', 'Electricity Bill', 1900, CATEGORIES.BILLS, 'expense'),
  tx('2026-02-28', 'Mutual Fund SIP', 5000, CATEGORIES.INVESTMENTS, 'expense'),

  // Mar 2026
  tx('2026-03-01', 'Monthly Salary', 80000, CATEGORIES.SALARY, 'income'),
  tx('2026-03-03', 'Grocery - Reliance Fresh', 2900, CATEGORIES.FOOD, 'expense'),
  tx('2026-03-05', 'Auto Rickshaw', 200, CATEGORIES.TRANSPORT, 'expense'),
  tx('2026-03-07', 'Movie Tickets - BookMyShow', 900, CATEGORIES.ENTERTAINMENT, 'expense'),
  tx('2026-03-09', 'WiFi Bill', 1299, CATEGORIES.BILLS, 'expense'),
  tx('2026-03-11', 'Ajio - T-Shirts', 1800, CATEGORIES.SHOPPING, 'expense'),
  tx('2026-03-13', 'Freelance Consulting', 18000, CATEGORIES.FREELANCE, 'income'),
  tx('2026-03-15', "Domino's Pizza", 650, CATEGORIES.FOOD, 'expense'),
  tx('2026-03-17', 'Petrol Fill-up', 2800, CATEGORIES.TRANSPORT, 'expense'),
  tx('2026-03-19', 'Blood Test', 1200, CATEGORIES.HEALTHCARE, 'expense'),
  tx('2026-03-21', 'Skillshare Subscription', 800, CATEGORIES.EDUCATION, 'expense'),
  tx('2026-03-24', 'Mobile Recharge', 699, CATEGORIES.BILLS, 'expense'),
  tx('2026-03-26', 'Dividend Income', 3500, CATEGORIES.INVESTMENTS, 'income'),
  tx('2026-03-28', 'Mutual Fund SIP', 5000, CATEGORIES.INVESTMENTS, 'expense'),
  tx('2026-03-30', 'Swiggy Instamart', 1100, CATEGORIES.FOOD, 'expense'),

  // Apr 2026
  tx('2026-04-01', 'Monthly Salary', 80000, CATEGORIES.SALARY, 'income'),
];
