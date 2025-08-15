// Place your full mockData JS object here.
import { MockData } from "../types/types";
import { User } from "../types/types";

// First, define the mockUsers array
export const mockUsers: User[] = [
  {
    hlName: "Alice.hl",
    address: "0x1234abcd5678efgh",
    avatar: "/avatar1.svg",
    verified: true,
    reputation: {
      score: 8500,
      level: 9,
      tradingVolume: "1200000",
      transactionCount: 452,
      communityRating: 4.9,
      trustScore: 95,
      badgesEarned: 8,
      daysActive: 456,
    },
    badges: [
      { 
        id: "1", 
        name: "Legendary Trader", 
        description: "Top 1% of all traders", 
        rarity: "legendary", 
        icon: "🏆",
        category: "trading",
        earnedAt: "2024-12-15"
      },
      { 
        id: "2", 
        name: "Whale", 
        description: "High volume trader", 
        rarity: "epic", 
        icon: "🐋",
        category: "trading",
        earnedAt: "2024-11-20"
      },
      {
        id: "9",
        name: "Community Leader",
        description: "Active in governance",
        rarity: "epic",
        icon: "👥",
        category: "governance",
        earnedAt: "2024-10-10"
      }
    ],
    socialConnections: [
      { platform: "twitter", username: "alice_crypto", verified: true, url: "https://twitter.com/alice_crypto", followers: 15420 },
      { platform: "discord", username: "Alice#001", verified: false, followers: 0 },
      { platform: "github", username: "alice_dev", verified: true, url: "https://github.com/alice_dev", followers: 890 },
    ],
    tradingMetrics: {
      totalVolume: "$1,200,000",
      totalTrades: 452,
      pnl: "+$89,450",
      winRate: 68.5,
      averagePositionSize: "$2,655",
      longestWinStreak: 12,
      longestLoseStreak: 3,
      favoriteMarkets: ["BTC-PERP", "ETH-PERP", "SOL-PERP"]
    },
    joinDate: "2023-03-15",
    lastActive: "2025-08-01T10:00:00Z",
    isOnline: true,
    rank: 3
  },
  {
    hlName: "Bob.hl",
    address: "0x5678abcd1234efgh",
    avatar: "/avatar2.svg",
    verified: false,
    reputation: {
      score: 4100,
      level: 5,
      tradingVolume: "520000",
      transactionCount: 311,
      communityRating: 4.2,
      trustScore: 84,
      badgesEarned: 3,
      daysActive: 234,
    },
    badges: [
      { 
        id: "3", 
        name: "Early Adopter", 
        description: "Joined in first 6 months", 
        rarity: "rare", 
        icon: "🚀",
        category: "achievement",
        earnedAt: "2023-12-01"
      },
      {
        id: "10",
        name: "Consistent Trader",
        description: "30+ days of activity",
        rarity: "common",
        icon: "📅",
        category: "trading",
        earnedAt: "2024-06-15"
      }
    ],
    socialConnections: [
      { platform: "discord", username: "Bob#2023", verified: false, followers: 0 },
      { platform: "telegram", username: "bob_trader", verified: false, followers: 0 },
    ],
    tradingMetrics: {
      totalVolume: "$520,000",
      totalTrades: 311,
      pnl: "+$12,300",
      winRate: 52.1,
      averagePositionSize: "$1,672",
      longestWinStreak: 7,
      longestLoseStreak: 5,
      favoriteMarkets: ["ETH-PERP", "MATIC-PERP"]
    },
    joinDate: "2023-06-20",
    lastActive: "2025-07-15T16:35:00Z",
    isOnline: false,
    rank: 15
  },
  {
    hlName: "Charlie.hl",
    address: "0x9abc1234def5678",
    avatar: "/avatar3.svg",
    verified: true,
    reputation: {
      score: 6700,
      level: 7,
      tradingVolume: "800000",
      transactionCount: 220,
      communityRating: 4.5,
      trustScore: 90,
      badgesEarned: 5,
      daysActive: 312,
    },
    badges: [
      {
        id: "4",
        name: "Consistent Trader",
        description: "Maintained activity for 12 months",
        rarity: "epic",
        icon: "📈",
        category: "trading",
        earnedAt: "2024-08-20"
      },
      {
        id: "5",
        name: "Helpful",
        description: "High community rating",
        rarity: "rare",
        icon: "🤝",
        category: "community",
        earnedAt: "2024-07-15"
      },
      {
        id: "11",
        name: "Risk Manager",
        description: "Low drawdown trader",
        rarity: "rare",
        icon: "🛡️",
        category: "trading",
        earnedAt: "2024-09-10"
      }
    ],
    socialConnections: [
      { platform: "discord", username: "charlie#2025", verified: true, followers: 0 },
      { platform: "github", username: "charliedev", verified: false, url: "https://github.com/charliedev", followers: 234 },
      { platform: "website", username: "charlie.dev", verified: true, url: "https://charlie.dev", followers: 0 },
    ],
    tradingMetrics: {
      totalVolume: "$800,000",
      totalTrades: 220,
      pnl: "+$45,200",
      winRate: 73.2,
      averagePositionSize: "$3,636",
      longestWinStreak: 9,
      longestLoseStreak: 2,
      favoriteMarkets: ["BTC-PERP", "AVAX-PERP", "DOT-PERP"]
    },
    joinDate: "2024-01-12",
    lastActive: "2025-08-10T12:15:00Z",
    isOnline: true,
    rank: 8
  },
  {
    hlName: "Diana.hl",
    address: "0x4567abcd89ef1234",
    avatar: "/avatar4.svg",
    verified: false,
    reputation: {
      score: 2300,
      level: 3,
      tradingVolume: "120000",
      transactionCount: 80,
      communityRating: 3.8,
      trustScore: 70,
      badgesEarned: 2,
      daysActive: 89,
    },
    badges: [
      { 
        id: "6", 
        name: "Newcomer", 
        description: "Joined recently", 
        rarity: "common", 
        icon: "🌱",
        category: "achievement",
        earnedAt: "2025-06-01"
      },
      {
        id: "12",
        name: "First Trade",
        description: "Completed first trade",
        rarity: "common",
        icon: "🎯",
        category: "trading",
        earnedAt: "2025-05-10"
      }
    ],
    socialConnections: [
      { platform: "twitter", username: "diana_crypto", verified: false, followers: 0 },
      { platform: "discord", username: "Diana#2025", verified: false, followers: 0 },
    ],
    tradingMetrics: {
      totalVolume: "$120,000",
      totalTrades: 80,
      pnl: "-$2,100",
      winRate: 41.3,
      averagePositionSize: "$1,500",
      longestWinStreak: 4,
      longestLoseStreak: 6,
      favoriteMarkets: ["ETH-PERP", "LINK-PERP"]
    },
    joinDate: "2025-05-05",
    lastActive: "2025-08-07T18:00:00Z",
    isOnline: false,
    rank: 42
  },
  {
    hlName: "Ethan.hl",
    address: "0xabcdef1234567890",
    avatar: "/avatar5.svg",
    verified: true,
    reputation: {
      score: 9900,
      level: 10,
      tradingVolume: "5000000",
      transactionCount: 1022,
      communityRating: 5.0,
      trustScore: 99,
      badgesEarned: 12,
      daysActive: 789,
    },
    badges: [
      { 
        id: "7", 
        name: "Mythic Champion", 
        description: "Top reputation score", 
        rarity: "legendary", 
        icon: "👑",
        category: "achievement",
        earnedAt: "2024-12-01"
      },
      { 
        id: "8", 
        name: "Liquidity Provider", 
        description: "Supplied high liquidity", 
        rarity: "epic", 
        icon: "💧",
        category: "trading",
        earnedAt: "2024-11-15"
      },
      {
        id: "13",
        name: "Governance Master",
        description: "Active in all proposals",
        rarity: "epic",
        icon: "🗳️",
        category: "governance",
        earnedAt: "2024-10-20"
      }
    ],
    socialConnections: [
      { platform: "twitter", username: "ethanpro", verified: true, followers: 45600 },
      { platform: "telegram", username: "ethan_team", verified: true, followers: 0 },
      { platform: "discord", username: "Ethan#0001", verified: true, followers: 0 },
      { platform: "github", username: "ethan_hyperliquid", verified: true, url: "https://github.com/ethan_hyperliquid", followers: 1234 },
    ],
    tradingMetrics: {
      totalVolume: "$5,000,000",
      totalTrades: 1022,
      pnl: "+$890,450",
      winRate: 82.7,
      averagePositionSize: "$4,893",
      longestWinStreak: 18,
      longestLoseStreak: 2,
      favoriteMarkets: ["BTC-PERP", "ETH-PERP", "SOL-PERP", "AVAX-PERP", "MATIC-PERP"]
    },
    joinDate: "2022-11-11",
    lastActive: "2025-08-11T08:00:00Z",
    isOnline: true,
    rank: 1
  }
];

// Now create the mockData object with the mockUsers already defined
export const mockData: MockData = {
	mockUsers: mockUsers,
	reputationLevels: [
		{ level: 1, name: "Newcomer", minScore: 0, maxScore: 999, color: "#6b7280", icon: "🌱" },
		{ level: 2, name: "Beginner", minScore: 1000, maxScore: 2499, color: "#10b981", icon: "🚀" },
		{ level: 3, name: "Apprentice", minScore: 2500, maxScore: 3999, color: "#3b82f6", icon: "📚" },
		{ level: 4, name: "Intermediate", minScore: 4000, maxScore: 5999, color: "#8b5cf6", icon: "⚡" },
		{ level: 5, name: "Advanced", minScore: 6000, maxScore: 7999, color: "#f59e0b", icon: "🔥" },
		{ level: 6, name: "Expert", minScore: 8000, maxScore: 9999, color: "#ef4444", icon: "💎" },
		{ level: 7, name: "Master", minScore: 10000, maxScore: 14999, color: "#ec4899", icon: "👑" },
		{ level: 8, name: "Grandmaster", minScore: 15000, maxScore: 19999, color: "#f97316", icon: "🌟" },
		{ level: 9, name: "Legend", minScore: 20000, maxScore: 29999, color: "#a855f7", icon: "🏆" },
		{ level: 10, name: "Mythic", minScore: 30000, maxScore: 999999, color: "#06b6d4", icon: "⚡" },
	]
};
