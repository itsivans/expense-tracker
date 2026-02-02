import { useState } from 'react';
import { ExpenseProvider } from './hooks/ExpenseContext';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './components/Dashboard';
import { History } from './components/History';
import { Settings } from './components/Settings';
import { AddExpenseDrawer } from './components/AddExpenseDrawer';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'history':
        return <History />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile container - max 450px on desktop, centered */}
      <div className="max-w-[450px] mx-auto min-h-screen bg-slate-50 relative shadow-xl">
        {/* Main content area */}
        <main className="overflow-y-auto">
          {renderContent()}
        </main>

        {/* Bottom Navigation */}
        <BottomNav
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onAddClick={() => setIsAddDrawerOpen(true)}
        />

        {/* Add Expense Drawer */}
        <AddExpenseDrawer
          isOpen={isAddDrawerOpen}
          onClose={() => setIsAddDrawerOpen(false)}
        />
      </div>
    </div>
  );
}

function App() {
  return (
    <ExpenseProvider>
      <AppContent />
    </ExpenseProvider>
  );
}

export default App;
