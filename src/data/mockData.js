export const mockCreators = [
  {
    creatorId: "1",
    name: "TechStreamer",
    tokenAddress: "0x1234...5678",
    bio: "Gaming and tech content creator",
    socialLinks: ["@techstreamer"],
    tokenSymbol: "TECH",
    tokenPrice: 0.15,
    followers: 125000,
    avgViews: 5000
  },
  {
    creatorId: "2", 
    name: "CryptoQueen",
    tokenAddress: "0x2345...6789",
    bio: "Crypto education and trading",
    socialLinks: ["@cryptoqueen"],
    tokenSymbol: "CRQ",
    tokenPrice: 0.22,
    followers: 89000,
    avgViews: 3200
  },
  {
    creatorId: "3",
    name: "ArtisticVibes",
    tokenAddress: "0x3456...7890", 
    bio: "Digital art and NFT creation",
    socialLinks: ["@artisticvibes"],
    tokenSymbol: "ART",
    tokenPrice: 0.08,
    followers: 45000,
    avgViews: 1800
  }
];

export const mockPredictionMarkets = [
  {
    marketId: "1",
    creatorId: "1",
    metric: "Stream Views",
    predictionType: "Will TechStreamer hit 10K views in next stream?",
    startTime: new Date().toISOString(),
    endTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    outcome: null,
    status: "active",
    totalBets: 1540,
    yesPool: 875,
    noPool: 665,
    currentOdds: { yes: 1.76, no: 2.32 }
  },
  {
    marketId: "2", 
    creatorId: "2",
    metric: "Follower Growth",
    predictionType: "Will CryptoQueen gain 1K followers this week?",
    startTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    outcome: null,
    status: "active",
    totalBets: 2340,
    yesPool: 1200,
    noPool: 1140,
    currentOdds: { yes: 1.95, no: 2.05 }
  },
  {
    marketId: "3",
    creatorId: "3", 
    metric: "NFT Sales",
    predictionType: "Will ArtisticVibes sell 5+ NFTs today?",
    startTime: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
    outcome: null,
    status: "active", 
    totalBets: 890,
    yesPool: 445,
    noPool: 445,
    currentOdds: { yes: 2.0, no: 2.0 }
  }
];

export const mockBets = [
  {
    betId: "1",
    marketId: "1", 
    fanId: "fan1",
    amount: 50,
    outcomeChosen: "yes",
    timestamp: new Date().toISOString()
  },
  {
    betId: "2",
    marketId: "2",
    fanId: "fan1", 
    amount: 25,
    outcomeChosen: "no",
    timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString()
  }
];

export const mockAnalytics = {
  totalVolume: 45230,
  activeMarkets: 12,
  totalUsers: 8924,
  weeklyGrowth: 23.5,
  popularCreators: mockCreators.slice(0, 3),
  recentActivity: [
    { time: "2m ago", action: "New bet placed", amount: "150 TECH", user: "0x1234...5678" },
    { time: "5m ago", action: "Market resolved", market: "Stream Views", outcome: "Yes" },
    { time: "8m ago", action: "Creator joined", creator: "NewArtist", token: "NEW" },
    { time: "12m ago", action: "Large bet", amount: "500 CRQ", user: "0x9876...5432" }
  ],
  volumeData: [
    { time: '00:00', volume: 1200 },
    { time: '04:00', volume: 800 },
    { time: '08:00', volume: 1800 },
    { time: '12:00', volume: 2400 },
    { time: '16:00', volume: 3200 },
    { time: '20:00', volume: 2800 }
  ]
};