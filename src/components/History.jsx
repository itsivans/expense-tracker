import { Trash2, Receipt } from 'lucide-react';
import { useExpenseContext } from '../hooks/ExpenseContext';
import { groupExpensesByDate, formatCurrency } from '../utils/dateUtils';

export function History() {
  const { expenses, deleteExpense, categories } = useExpenseContext();
  const groupedExpenses = groupExpensesByDate(expenses);

  const getCategoryColor = (categoryId) => {
    const cat = categories.find((c) => c.id === categoryId);
    return cat?.color || '#64748b';
  };

  const getCategoryName = (categoryId) => {
    const cat = categories.find((c) => c.id === categoryId);
    return cat?.name || categoryId;
  };

  return (
    <div className="p-4 pb-24">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">History</h1>

      {groupedExpenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400">
          <Receipt className="w-16 h-16 mb-4 opacity-50" />
          <p className="text-lg font-medium">No expenses yet</p>
          <p className="text-sm mt-1">Your transactions will appear here</p>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedExpenses.map((group) => (
            <div key={group.date}>
              <h2 className="text-sm font-semibold text-slate-500 mb-3 uppercase tracking-wide">
                {group.label}
              </h2>
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden divide-y divide-slate-100">
                {group.expenses.map((expense) => (
                  <div
                    key={expense.id}
                    className="flex items-center justify-between p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${getCategoryColor(expense.category)}20` }}
                      >
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getCategoryColor(expense.category) }}
                        />
                      </div>
                      <div>
                        <p className="text-slate-800 font-medium">
                          {expense.note || getCategoryName(expense.category)}
                        </p>
                        <p className="text-slate-400 text-sm">
                          {getCategoryName(expense.category)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-800 font-semibold">
                        -{formatCurrency(expense.amount)}
                      </span>
                      <button
                        onClick={() => deleteExpense(expense.id)}
                        className="touch-target flex items-center justify-center text-slate-300 active:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
