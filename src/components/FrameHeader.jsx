import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Search, Bell, User } from 'lucide-react';

const FrameHeader = ({ title = "FantoPredict" }) => {
  return (
    <header className="glass-effect border-b border-white/10 px-4 sm:px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <h1 className="text-xl font-bold text-text-primary hidden sm:block">{title}</h1>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-3 flex-1 max-w-md mx-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search creators, markets..."
              className="w-full bg-surface/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary/50"
            />
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button className="p-2 hover:bg-surface/50 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-text-secondary" />
          </button>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default FrameHeader;