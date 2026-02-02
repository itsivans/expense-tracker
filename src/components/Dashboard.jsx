import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useExpenseContext } from '../hooks/ExpenseContext';
import { formatCurrency } from '../utils/dateUtils';
import { format } from 'date-fns';

export function Dashboard() {
  const { getBudgetProgress, getExpensesByCategory, getCurrentMonthExpenses } =
    useExpenseContext();

  const budgetProgress = getBudgetProgress();
  const categoryData = getExpensesByCategory();
  const recentExpenses = getCurrentMonthExpenses().slice(0, 3);
  const currentMonth = format(new Date(), 'MMMM yyyy');

  return (
    <div className="p-4 pb-24 space-y-4">
      {/* Header */}
      <div className="text-center py-2">
        <h1 className="text-2xl font-bold text-slate-800">SpendWise</h1>
        <p className="text-slate-500 text-sm">{currentMonth}</p>
      </div>

      {/* Total Spent Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg shadow-indigo-500/20">
        <div className="flex items-center gap-2 mb-2">
          <Wallet className="w-5 h-5 opacity-80" />
          <span className="text-indigo-200 text-sm font-medium">Total Spent</span>
        </div>
        <p className="text-4xl font-bold mb-4">
          {formatCurrency(budgetProgress.spent)}
        </p>
        <div className="flex items-center gap-2 text-sm">
          {budgetProgress.isOverBudget ? (
            <>
              <TrendingUp className="w-4 h-4 text-red-300" />
              <span className="text-red-200">
                Over budget by {formatCurrency(budgetProgress.spent - budgetProgress.budget)}
              </span>
            </>
          ) : (
            <>
              <TrendingDown className="w-4 h-4 text-green-300" />
              <span className="text-green-200">
                {formatCurrency(budgetProgress.remaining)} remaining
              </span>
            </>
          )}
        </div>
      </div>

      {/* Budget Progress */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-3">
          <span className="text-slate-600 font-medium">Monthly Budget</span>
          <span className="text-slate-800 font-semibold">
            {formatCurrency(budgetProgress.budget)}
          </span>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              budgetProgress.isOverBudget
                ? 'bg-red-500'
                : budgetProgress.percentage > 75
                ? 'bg-amber-500'
                : 'bg-indigo-600'
            }`}
            style={{ width: `${Math.min(budgetProgress.percentage, 100)}%` }}
          />
        </div>
        <p className="text-slate-500 text-sm mt-2">
          {budgetProgress.percentage.toFixed(0)}% of budget used
        </p>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <h2 className="text-slate-800 font-semibold mb-4">Spending by Category</h2>
        {categoryData.length > 0 ? (
          <div className="flex items-center gap-4">
            <div className="w-32 h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    innerRadius={35}
                    outerRadius={55}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2">
              {categoryData.map((cat) => (
                <div key={cat.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="text-sm text-slate-600">{cat.name}</span>
                  </div>
                  <span className="text-sm font-medium text-slate-800">
                    {formatCurrency(cat.value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-slate-400">
            <p>No expenses this month</p>
            <p className="text-sm mt-1">Tap + to add your first expense</p>
          </div>
        )}
      </div>

      {/* Recent Transactions */}
      {recentExpenses.length > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h2 className="text-slate-800 font-semibold mb-4">Recent Transactions</h2>
          <div className="space-y-3">
            {recentExpenses.map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between py-2"
              >
                <div>
                  <p className="text-slate-800 font-medium">{expense.note || expense.category}</p>
                  <p className="text-slate-400 text-sm capitalize">{expense.category}</p>
                </div>
                <span className="text-slate-800 font-semibold">
                  -{formatCurrency(expense.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
