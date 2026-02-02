import { LayoutDashboard, Clock, Settings, Plus } from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'add', icon: Plus, label: 'Add', isFab: true },
  { id: 'history', icon: Clock, label: 'History' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export function BottomNav({ activeTab, onTabChange, onAddClick }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-2 pb-safe z-40">
      <div className="max-w-[450px] mx-auto flex items-center justify-around h-16">
        {navItems.map((item) => {
          if (item.isFab) {
            return (
              <button
                key={item.id}
                onClick={onAddClick}
                className="touch-target flex items-center justify-center w-14 h-14 -mt-6 rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 active:scale-95 transition-transform"
                aria-label="Add expense"
              >
                <Plus className="w-7 h-7" />
              </button>
            );
          }

          const isActive = activeTab === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`touch-target flex flex-col items-center justify-center gap-1 px-4 py-2 transition-colors ${
                isActive
                  ? 'text-indigo-600'
                  : 'text-slate-400 active:text-slate-600'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
