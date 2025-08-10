export type Badge = {
  id: string;
  name: string;
  description: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  icon: string;
};

export type SocialConnection = {
  platform: string;
  username: string;
  verified: boolean;
  url?: string;
};

export type Reputation = {
  score: number;
  level: number;
  tradingVolume: string;
  transactionCount: number;
  communityRating: number;
  trustScore: number;
};

export type User = {
  hlName: string;
  address: string;
  avatar: string;
  verified: boolean;
  reputation: Reputation;
  badges: Badge[];
  socialConnections: SocialConnection[];
  joinDate: string;
  lastActive: string;
};

export type ReputationLevel = {
  level: number;
  name: string;
  minScore: number;
  maxScore: number;
  color: string;
};

export type MockData = {
  mockUsers: User[];
  reputationLevels: ReputationLevel[];
};
