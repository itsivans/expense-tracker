import { createContext, useContext } from 'react';
import { useExpenses } from './useExpenses';

const ExpenseContext = createContext(null);

export function ExpenseProvider({ children }) {
  const expenseData = useExpenses();

  return (
    <ExpenseContext.Provider value={expenseData}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenseContext() {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenseContext must be used within an ExpenseProvider');
  }
  return context;
}
