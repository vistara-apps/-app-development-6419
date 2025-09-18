import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Users, Activity, DollarSign } from 'lucide-react';
import { mockAnalytics } from '../data/mockData';

const StatsCard = ({ icon: Icon, title, value, change, changeLabel }) => (
  <div className="glass-effect rounded-xl p-6">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-purple-500/20 rounded-lg">
          <Icon className="w-5 h-5 text-purple-400" />
        </div>
        <span className="text-text-secondary text-sm">{title}</span>
      </div>
      {change && (
        <div className="flex items-center space-x-1 text-accent text-sm">
          <TrendingUp className="w-4 h-4" />
          <span>+{change}%</span>
        </div>
      )}
    </div>
    <div className="text-text-primary font-bold text-2xl">{value}</div>
    {changeLabel && (
      <div className="text-text-secondary text-xs mt-1">{changeLabel}</div>
    )}
  </div>
);

const Dashboard = () => {
  const stats = [
    {
      icon: DollarSign,
      title: "Total Volume",
      value: `$${mockAnalytics.totalVolume.toLocaleString()}`,
      change: 23.5,
      changeLabel: "vs last week"
    },
    {
      icon: Activity,
      title: "Active Markets", 
      value: mockAnalytics.activeMarkets,
      change: 15.2,
      changeLabel: "new this week"
    },
    {
      icon: Users,
      title: "Total Users",
      value: mockAnalytics.totalUsers.toLocaleString(),
      change: 8.7,
      changeLabel: "monthly growth"
    },
    {
      icon: TrendingUp,
      title: "Success Rate",
      value: "73%",
      change: 5.1,
      changeLabel: "prediction accuracy"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-effect rounded-xl p-6">
          <h3 className="text-text-primary font-bold text-lg mb-4">Volume Activity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={mockAnalytics.volumeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" stroke="#a0a0a0" fontSize={12} />
              <YAxis stroke="#a0a0a0" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255,255,255,0.1)', 
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  backdropFilter: 'blur(4px)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="volume" 
                stroke="#8B5CF6" 
                strokeWidth={2}
                dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <h3 className="text-text-primary font-bold text-lg mb-4">Recent Activity</h3>
          <div className="space-y-3 max-h-48 overflow-y-auto">
            {mockAnalytics.recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-white/5 last:border-b-0">
                <div>
                  <div className="text-text-primary text-sm font-medium">{activity.action}</div>
                  {activity.amount && (
                    <div className="text-accent text-xs">{activity.amount}</div>
                  )}
                  {activity.market && (
                    <div className="text-text-secondary text-xs">{activity.market} - {activity.outcome}</div>
                  )}
                  {activity.creator && (
                    <div className="text-text-secondary text-xs">{activity.creator} ({activity.token})</div>
                  )}
                </div>
                <div className="text-text-secondary text-xs">{activity.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-effect rounded-xl p-6">
        <h3 className="text-text-primary font-bold text-lg mb-4">Top Performing Creators</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockAnalytics.popularCreators.map((creator, index) => (
            <div key={creator.creatorId} className="p-4 bg-surface/30 rounded-lg">
              <div className="flex items-center space-x-3 mb-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{creator.name[0]}</span>
                  </div>
                  {index === 0 && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-xs">👑</span>
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-text-primary font-semibold text-sm">{creator.name}</div>
                  <div className="text-accent text-xs">${creator.tokenSymbol}</div>
                </div>
              </div>
              <div className="space-y-1 text-xs text-text-secondary">
                <div>Price: ${creator.tokenPrice}</div>
                <div>Followers: {(creator.followers / 1000).toFixed(0)}K</div>
                <div className="text-accent">+12% 24h</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;