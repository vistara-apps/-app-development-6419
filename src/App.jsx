import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import FrameHeader from './components/FrameHeader';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import CreatorCard from './components/CreatorCard';
import PredictionCard from './components/PredictionCard';
import CreatorOnboarding from './components/CreatorOnboarding';
import TokenBalance from './components/TokenBalance';
import { mockCreators, mockPredictionMarkets, mockBets } from './data/mockData';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const { address, isConnected } = useAccount();
  const { createSession } = usePaymentContext();
  const [activeView, setActiveView] = useState('dashboard');
  const [userType, setUserType] = useState('fan'); // 'fan' or 'creator'
  const [creators, setCreators] = useState(mockCreators);
  const [predictionMarkets, setPredictionMarkets] = useState(mockPredictionMarkets);
  const [userBets, setUserBets] = useState(mockBets);
  const [selectedCreator, setSelectedCreator] = useState(null);
  const [userBalances, setUserBalances] = useState({
    TECH: { balance: 150, value: 22.5, change24h: 12.3 },
    CRQ: { balance: 75, value: 16.5, change24h: -5.2 },
    ART: { balance: 200, value: 16.0, change24h: 8.1 }
  });

  const handleBet = async (betData) => {
    try {
      // Simulate payment processing
      await createSession(`$${(betData.amount * 0.001).toFixed(3)}`);
      
      const newBet = {
        betId: Date.now().toString(),
        marketId: betData.marketId,
        fanId: address,
        amount: betData.amount,
        outcomeChosen: betData.outcome,
        timestamp: new Date().toISOString()
      };
      
      setUserBets(prev => [...prev, newBet]);
      
      // Update market pools
      setPredictionMarkets(prev => prev.map(market => {
        if (market.marketId === betData.marketId) {
          const newYesPool = market.yesPool + (betData.outcome === 'yes' ? betData.amount : 0);
          const newNoPool = market.noPool + (betData.outcome === 'no' ? betData.amount : 0);
          const totalPool = newYesPool + newNoPool;
          
          return {
            ...market,
            yesPool: newYesPool,
            noPool: newNoPool,
            totalBets: market.totalBets + betData.amount,
            currentOdds: {
              yes: totalPool / newYesPool,
              no: totalPool / newNoPool
            }
          };
        }
        return market;
      }));
      
      // Update user balance
      setUserBalances(prev => ({
        ...prev,
        [betData.tokenSymbol]: {
          ...prev[betData.tokenSymbol],
          balance: prev[betData.tokenSymbol].balance - betData.amount
        }
      }));
      
    } catch (error) {
      console.error('Bet failed:', error);
      alert('Bet failed. Please try again.');
    }
  };

  const handleCreatorComplete = (newCreator) => {
    setCreators(prev => [...prev, newCreator]);
    setActiveView('dashboard');
    setUserType('creator');
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
        
      case 'markets':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-text-primary">Prediction Markets</h2>
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-surface/50 text-text-secondary rounded-lg hover:bg-surface/70 transition-colors">
                  Active
                </button>
                <button className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors">
                  Finished
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {predictionMarkets.map(market => {
                const creator = creators.find(c => c.creatorId === market.creatorId);
                return (
                  <PredictionCard
                    key={market.marketId}
                    market={market}
                    creator={creator}
                    onBet={handleBet}
                  />
                );
              })}
            </div>
          </div>
        );
        
      case 'creators':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-text-primary">Creators</h2>
              <button 
                onClick={() => setUserType('creator')}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                Become a Creator
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {creators.map(creator => (
                <CreatorCard
                  key={creator.creatorId}
                  creator={creator}
                  variant="detailed"
                  onClick={() => setSelectedCreator(creator)}
                />
              ))}
            </div>
          </div>
        );
        
      case 'portfolio':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-text-primary">My Portfolio</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(userBalances).map(([symbol, data]) => (
                <TokenBalance
                  key={symbol}
                  tokenSymbol={symbol}
                  balance={data.balance}
                  value={data.value}
                  change24h={data.change24h}
                />
              ))}
            </div>
            
            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-text-primary font-bold text-lg mb-4">My Active Bets</h3>
              <div className="space-y-4">
                {userBets.map(bet => {
                  const market = predictionMarkets.find(m => m.marketId === bet.marketId);
                  const creator = creators.find(c => c.creatorId === market?.creatorId);
                  
                  return (
                    <div key={bet.betId} className="p-4 bg-surface/30 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-text-primary font-medium">{market?.predictionType}</div>
                          <div className="text-text-secondary text-sm">{creator?.name}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-text-primary font-bold">
                            {bet.amount} {creator?.tokenSymbol}
                          </div>
                          <div className={`text-sm ${bet.outcomeChosen === 'yes' ? 'text-accent' : 'text-red-400'}`}>
                            {bet.outcomeChosen.toUpperCase()}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
        
      case 'onboarding':
        return <CreatorOnboarding onComplete={handleCreatorComplete} />;
        
      default:
        return <Dashboard />;
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-3xl">F</span>
          </div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">FantoPredict</h1>
          <p className="text-text-secondary mb-8">Connect your wallet to start predicting creator performance</p>
          <FrameHeader />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar 
        activeView={activeView} 
        onViewChange={setActiveView}
        userType={userType}
      />
      
      <div className="flex-1 flex flex-col">
        <FrameHeader />
        
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;