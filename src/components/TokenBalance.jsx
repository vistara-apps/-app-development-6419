import React from 'react';
import { Wallet, TrendingUp } from 'lucide-react';

const TokenBalance = ({ 
  tokenSymbol, 
  balance, 
  value, 
  change24h, 
  variant = "default" 
}) => {
  const isPositiveChange = change24h >= 0;

  return (
    <div className="glass-effect rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Wallet className="w-4 h-4 text-text-secondary" />
          <span className="text-text-secondary text-sm">{tokenSymbol}</span>
        </div>
        <div className={`flex items-center space-x-1 text-xs ${isPositiveChange ? 'text-accent' : 'text-red-400'}`}>
          <TrendingUp className="w-3 h-3" />
          <span>{isPositiveChange ? '+' : ''}{change24h.toFixed(2)}%</span>
        </div>
      </div>
      
      <div className="space-y-1">
        <div className="text-text-primary font-bold text-lg">
          {balance.toLocaleString()} {tokenSymbol}
        </div>
        <div className="text-text-secondary text-sm">
          ≈ ${value.toFixed(2)} USD
        </div>
      </div>
    </div>
  );
};

export default TokenBalance;