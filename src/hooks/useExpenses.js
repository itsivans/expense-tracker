import { useLocalStorage } from './useLocalStorage';
import { startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

const CATEGORIES = [
  { id: 'food', name: 'Food & Dining', color: '#ef4444' },
  { id: 'transport', name: 'Transport', color: '#f97316' },
  { id: 'shopping', name: 'Shopping', color: '#eab308' },
  { id: 'entertainment', name: 'Entertainment', color: '#22c55e' },
  { id: 'bills', name: 'Bills & Utilities', color: '#3b82f6' },
  { id: 'health', name: 'Health', color: '#8b5cf6' },
  { id: 'other', name: 'Other', color: '#64748b' },
];

export function useExpenses() {
  const [expenses, setExpenses] = useLocalStorage('spendwise-expenses', []);
  const [budget, setBudget] = useLocalStorage('spendwise-budget', 1000);

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  const updateExpense = (id, updates) => {
    setExpenses((prev) =>
      prev.map((expense) =>
        expense.id === id ? { ...expense, ...updates } : expense
      )
    );
  };

  const getCurrentMonthExpenses = () => {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    return expenses.filter((expense) => {
      const expenseDate = new Date(expense.date);
      return isWithinInterval(expenseDate, { start: monthStart, end: monthEnd });
    });
  };

  const getCurrentMonthTotal = () => {
    return getCurrentMonthExpenses().reduce(
      (sum, expense) => sum + parseFloat(expense.amount),
      0
    );
  };

  const getExpensesByCategory = () => {
    const monthExpenses = getCurrentMonthExpenses();
    const categoryTotals = {};

    monthExpenses.forEach((expense) => {
      if (!categoryTotals[expense.category]) {
        categoryTotals[expense.category] = 0;
      }
      categoryTotals[expense.category] += parseFloat(expense.amount);
    });

    return CATEGORIES.map((cat) => ({
      ...cat,
      value: categoryTotals[cat.id] || 0,
    })).filter((cat) => cat.value > 0);
  };

  const getBudgetProgress = () => {
    const total = getCurrentMonthTotal();
    const percentage = budget > 0 ? (total / budget) * 100 : 0;
    return {
      spent: total,
      budget,
      percentage: Math.min(percentage, 100),
      remaining: Math.max(budget - total, 0),
      isOverBudget: total > budget,
    };
  };

  return {
    expenses,
    budget,
    setBudget,
    addExpense,
    deleteExpense,
    updateExpense,
    getCurrentMonthExpenses,
    getCurrentMonthTotal,
    getExpensesByCategory,
    getBudgetProgress,
    categories: CATEGORIES,
  };
}
