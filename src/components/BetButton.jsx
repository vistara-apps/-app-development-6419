import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const BetButton = ({ 
  variant = "default", 
  outcome, 
  odds, 
  pool, 
  onClick 
}) => {
  const isYes = outcome === "YES";
  const isSelected = variant === "selected";
  
  const baseClasses = "p-4 rounded-lg border transition-all cursor-pointer";
  const selectedClasses = isSelected 
    ? "border-primary bg-primary/20" 
    : "border-white/10 bg-surface/30 hover:border-white/20 hover:bg-surface/50";

  return (
    <div 
      className={`${baseClasses} ${selectedClasses}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          {isYes ? (
            <TrendingUp className="w-4 h-4 text-accent" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-400" />
          )}
          <span className={`font-bold ${isYes ? 'text-accent' : 'text-red-400'}`}>
            {outcome}
          </span>
        </div>
        <span className="text-text-primary font-bold">
          {odds.toFixed(2)}x
        </span>
      </div>
      
      <div className="text-xs text-text-secondary">
        Pool: {pool.toLocaleString()} tokens
      </div>
      
      <div className="mt-2">
        <div className="w-full bg-white/10 rounded-full h-1">
          <div 
            className={`h-1 rounded-full ${isYes ? 'bg-accent' : 'bg-red-400'}`}
            style={{ 
              width: `${Math.min((pool / (pool + (isYes ? 665 : 875))) * 100, 100)}%` 
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default BetButton;