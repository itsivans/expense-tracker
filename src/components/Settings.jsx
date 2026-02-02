import { useState } from 'react';
import { DollarSign, Trash2, AlertCircle } from 'lucide-react';
import { useExpenseContext } from '../hooks/ExpenseContext';
import { formatCurrency } from '../utils/dateUtils';

export function Settings() {
  const { budget, setBudget, expenses } = useExpenseContext();
  const [budgetInput, setBudgetInput] = useState(budget.toString());
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleBudgetSave = () => {
    const newBudget = parseFloat(budgetInput);
    if (!isNaN(newBudget) && newBudget > 0) {
      setBudget(newBudget);
    }
  };

  const handleClearData = () => {
    localStorage.removeItem('spendwise-expenses');
    localStorage.removeItem('spendwise-budget');
    window.location.reload();
  };

  return (
    <div className="p-4 pb-24">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Settings</h1>

      <div className="space-y-4">
        {/* Budget Setting */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-slate-800 font-semibold">Monthly Budget</h2>
              <p className="text-slate-400 text-sm">
                Current: {formatCurrency(budget)}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                $
              </span>
              <input
                type="number"
                inputMode="decimal"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                className="w-full pl-8 pr-4 py-3 text-slate-800 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              onClick={handleBudgetSave}
              className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-xl active:bg-indigo-700 transition-colors touch-target"
            >
              Save
            </button>
          </div>
        </div>

        {/* Data Summary */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h2 className="text-slate-800 font-semibold mb-3">Data Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Total Transactions</span>
              <span className="text-slate-800 font-medium">{expenses.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Storage Used</span>
              <span className="text-slate-800 font-medium">
                {(JSON.stringify(expenses).length / 1024).toFixed(1)} KB
              </span>
            </div>
          </div>
        </div>

        {/* Clear Data */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h2 className="text-slate-800 font-semibold">Clear All Data</h2>
              <p className="text-slate-400 text-sm">
                This will delete all your expenses
              </p>
            </div>
          </div>

          {!showClearConfirm ? (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="w-full py-3 border border-red-200 text-red-600 font-medium rounded-xl active:bg-red-50 transition-colors touch-target"
            >
              Clear Data
            </button>
          ) : (
            <div className="space-y-3">
              <div className="flex items-start gap-2 p-3 bg-red-50 rounded-xl">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">
                  This action cannot be undone. All your expense data will be permanently deleted.
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 font-medium rounded-xl active:bg-slate-200 transition-colors touch-target"
                >
                  Cancel
                </button>
                <button
                  onClick={handleClearData}
                  className="flex-1 py-3 bg-red-600 text-white font-medium rounded-xl active:bg-red-700 transition-colors touch-target"
                >
                  Delete All
                </button>
              </div>
            </div>
          )}
        </div>

        {/* App Info */}
        <div className="text-center text-slate-400 text-sm pt-4">
          <p>SpendWise v1.0.0</p>
          <p className="mt-1">Your data is stored locally on this device</p>
        </div>
      </div>
    </div>
  );
}
