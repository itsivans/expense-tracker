import { format, isToday, isYesterday, parseISO } from 'date-fns';

export function formatExpenseDate(dateString) {
  const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;

  if (isToday(date)) {
    return 'Today';
  }
  if (isYesterday(date)) {
    return 'Yesterday';
  }
  return format(date, 'EEEE, MMM d');
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function groupExpensesByDate(expenses) {
  const groups = {};

  expenses.forEach((expense) => {
    const dateKey = format(parseISO(expense.date), 'yyyy-MM-dd');
    if (!groups[dateKey]) {
      groups[dateKey] = {
        date: expense.date,
        label: formatExpenseDate(expense.date),
        expenses: [],
      };
    }
    groups[dateKey].expenses.push(expense);
  });

  return Object.values(groups).sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
}
