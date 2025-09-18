import React, { useState } from 'react';
import { Clock, TrendingUp, Users } from 'lucide-react';
import BetButton from './BetButton';

const PredictionCard = ({ market, creator, variant = "active", onBet }) => {
  const [selectedOutcome, setSelectedOutcome] = useState(null);
  const [betAmount, setBetAmount] = useState('');

  const timeRemaining = () => {
    const end = new Date(market.endTime);
    const now = new Date();
    const diff = end - now;
    
    if (diff <= 0) return "Ended";
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const handleBet = (outcome) => {
    if (!betAmount || !selectedOutcome) return;
    
    onBet?.({
      marketId: market.marketId,
      outcome: selectedOutcome,
      amount: parseFloat(betAmount),
      tokenSymbol: creator.tokenSymbol
    });
    
    setBetAmount('');
    setSelectedOutcome(null);
  };

  return (
    <div className={`glass-effect rounded-xl p-6 ${variant === 'finished' ? 'opacity-75' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">{creator.name[0]}</span>
            </div>
            <span className="text-text-secondary text-sm">{creator.name}</span>
            <span className="text-accent text-sm">${creator.tokenSymbol}</span>
          </div>
          <h3 className="text-text-primary font-semibold text-base mb-2">
            {market.predictionType}
          </h3>
          <div className="flex items-center space-x-4 text-xs text-text-secondary">
            <div className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {timeRemaining()}
            </div>
            <div className="flex items-center">
              <Users className="w-3 h-3 mr-1" />
              {market.totalBets} bets
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-text-primary font-bold text-lg">
            ${market.totalBets.toLocaleString()}
          </div>
          <div className="text-text-secondary text-xs">Total Volume</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <BetButton
          variant={selectedOutcome === 'yes' ? 'selected' : 'default'}
          outcome="YES"
          odds={market.currentOdds.yes}
          pool={market.yesPool}
          onClick={() => setSelectedOutcome('yes')}
        />
        <BetButton
          variant={selectedOutcome === 'no' ? 'selected' : 'default'}
          outcome="NO" 
          odds={market.currentOdds.no}
          pool={market.noPool}
          onClick={() => setSelectedOutcome('no')}
        />
      </div>

      {selectedOutcome && variant === 'active' && (
        <div className="space-y-3 pt-4 border-t border-white/10">
          <div className="flex space-x-3">
            <input
              type="number"
              placeholder={`Amount in ${creator.tokenSymbol}`}
              value={betAmount}
              onChange={(e) => setBetAmount(e.target.value)}
              className="flex-1 bg-surface/50 border border-white/10 rounded-lg px-3 py-2 text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary/50"
            />
            <button
              onClick={() => handleBet(selectedOutcome)}
              disabled={!betAmount || !selectedOutcome}
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Bet
            </button>
          </div>
          {betAmount && (
            <div className="text-xs text-text-secondary">
              Potential payout: {(parseFloat(betAmount) * market.currentOdds[selectedOutcome]).toFixed(2)} {creator.tokenSymbol}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PredictionCard;