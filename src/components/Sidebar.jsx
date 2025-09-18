import React from 'react';
import { Home, TrendingUp, Users, Plus, Settings, HelpCircle } from 'lucide-react';

const Sidebar = ({ activeView, onViewChange, userType = "fan" }) => {
  const fanMenuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'markets', icon: TrendingUp, label: 'Prediction Markets' },
    { id: 'creators', icon: Users, label: 'Creators' },
    { id: 'portfolio', icon: Settings, label: 'My Bets' }
  ];

  const creatorMenuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'markets', icon: TrendingUp, label: 'My Markets' },
    { id: 'onboarding', icon: Plus, label: 'Create Market' },
    { id: 'analytics', icon: Settings, label: 'Analytics' }
  ];

  const menuItems = userType === 'creator' ? creatorMenuItems : fanMenuItems;

  return (
    <aside className="w-64 glass-effect border-r border-white/10 h-screen">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">F</span>
          </div>
          <div>
            <h1 className="text-text-primary font-bold text-xl">FantoPredict</h1>
            <p className="text-text-secondary text-xs">Creator Predictions</p>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => onViewChange(id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                activeView === id
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="text-text-secondary text-xs uppercase tracking-wider mb-3">Account</div>
          <div className="space-y-2">
            <button className="w-full flex items-center space-x-3 px-4 py-2 text-text-secondary hover:text-text-primary transition-colors">
              <Settings className="w-4 h-4" />
              <span className="text-sm">Settings</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-2 text-text-secondary hover:text-text-primary transition-colors">
              <HelpCircle className="w-4 h-4" />
              <span className="text-sm">Help</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;