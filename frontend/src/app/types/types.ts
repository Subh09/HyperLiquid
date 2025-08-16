export type Badge = {
  id: string;
  name: string;
  description: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  icon: string;
  category: "trading" | "community" | "achievement" | "governance";
  earnedAt?: string;
};

export type SocialConnection = {
  platform: "twitter" | "discord" | "github" | "telegram" | "website";
  username: string;
  verified: boolean;
  url?: string;
  followers?: number;
};

export type TradingMetrics = {
  totalVolume: string;
  totalTrades: number;
  pnl: string;
  winRate: number;
  averagePositionSize: string;
  longestWinStreak: number;
  longestLoseStreak: number;
  favoriteMarkets: string[];
};

export type Reputation = {
  score: number;
  level: number;
  tradingVolume: string;
  transactionCount: number;
  communityRating: number;
  trustScore: number;
  badgesEarned: number;
  daysActive: number;
};

export type User = {
  hlName: string;
  address: string;
  avatar: string;
  verified: boolean;
  reputation: Reputation;
  badges: Badge[];
  socialConnections: SocialConnection[];
  tradingMetrics: TradingMetrics;
  joinDate: string;
  lastActive: string;
  isOnline: boolean;
  rank?: number;
};

export type ReputationLevel = {
  level: number;
  name: string;
  minScore: number;
  maxScore: number;
  color: string;
  icon: string;
};

export type MockData = {
  mockUsers: User[];
  reputationLevels: ReputationLevel[];
};

export type HyperliquidAPI = {
  getHLNames: (page?: number, limit?: number) => Promise<{ 
    names: { name: string; address: string }[]; 
    total: number; 
    page: number; 
    hasMore: boolean 
  }>;
  getUserProfile: (address: string) => Promise<User | null>;
  getTradingData: (address: string) => Promise<{
    currentPositions: any[];
    recentTrades: any[];
    portfolioValue: string;
    dailyPnL: string;
    openOrders: any[];
  }>;
  getMarketData: (markets: string[]) => Promise<{
    [market: string]: {
      price: string;
      change24h: string;
      volume24h: string;
      openInterest: string;
    }
  }>;
  checkNameAvailability: (name: string) => Promise<{ 
    available: boolean; 
    price?: string; 
    estimatedGas?: string;
    expiryDate?: string;
  }>;
  claimName: (name: string, address: string, signature: string) => Promise<{ 
    success: boolean; 
    txHash?: string; 
    error?: string;
    estimatedGas?: string;
  }>;
  subscribeToUpdates: (callback: (data: any) => void) => void;
  unsubscribe: () => void;
  init: () => void;
  destroy: () => void;
};

export type SearchFilters = {
  verified: boolean;
  minReputation: number;
  badgeFilter: string[];
  tradingVolume: string;
  sortBy: "reputation" | "volume" | "recent" | "name";
};

// New type for HL name API response
export type HLNameResponse = {
  name: string;
  expiration: string;
  namehash: string;
  addresses: string;
  controller: string;
  owner: string;
  primaryName: string | null;
  createdAt: string;
  isOnboarded: boolean;
};

// Enhanced User type that can work with both mock data and API data
export type UserFromAPI = {
  hlName: string;
  address: string;
  avatar?: string;
  verified: boolean;
  reputation: Reputation;
  badges: Badge[];
  socialConnections: SocialConnection[];
  tradingMetrics: TradingMetrics;
  joinDate: string;
  lastActive: string;
  isOnline: boolean;
  rank?: number;
  // Additional fields from API
  expiration?: string;
  namehash?: string;
  controller?: string;
  owner?: string;
  primaryName?: string | null;
  createdAt?: string;
  isOnboarded?: boolean;
};
