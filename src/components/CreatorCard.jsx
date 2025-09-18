import React from 'react';
import { TrendingUp, Users, Eye } from 'lucide-react';

const CreatorCard = ({ creator, variant = "compact", onClick }) => {
  const { name, tokenSymbol, tokenPrice, followers, avgViews, bio } = creator;

  if (variant === "compact") {
    return (
      <div 
        className="glass-effect rounded-lg p-4 hover:bg-white/10 transition-all cursor-pointer"
        onClick={onClick}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">{name[0]}</span>
            </div>
            <div>
              <h3 className="text-text-primary font-semibold text-sm">{name}</h3>
              <span className="text-text-secondary text-xs">${tokenSymbol}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-text-primary font-bold text-sm">${tokenPrice}</div>
            <div className="text-accent text-xs flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12%
            </div>
          </div>
        </div>
        
        <div className="flex justify-between text-xs text-text-secondary">
          <div className="flex items-center">
            <Users className="w-3 h-3 mr-1" />
            {(followers / 1000).toFixed(0)}K
          </div>
          <div className="flex items-center">
            <Eye className="w-3 h-3 mr-1" />
            {(avgViews / 1000).toFixed(1)}K avg
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-xl p-6 hover:bg-white/10 transition-all cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-xl">{name[0]}</span>
          </div>
          <div>
            <h3 className="text-text-primary font-bold text-lg">{name}</h3>
            <p className="text-text-secondary text-sm mb-2">{bio}</p>
            <span className="text-accent font-medium">${tokenSymbol}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-text-primary font-bold text-xl">${tokenPrice}</div>
          <div className="text-accent text-sm flex items-center">
            <TrendingUp className="w-4 h-4 mr-1" />
            +12% 24h
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center text-text-secondary">
          <Users className="w-4 h-4 mr-2" />
          <span>{(followers / 1000).toFixed(0)}K followers</span>
        </div>
        <div className="flex items-center text-text-secondary">
          <Eye className="w-4 h-4 mr-2" />
          <span>{(avgViews / 1000).toFixed(1)}K avg views</span>
        </div>
      </div>
    </div>
  );
};

export default CreatorCard;