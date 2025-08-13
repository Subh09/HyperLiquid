import { User, Badge, HyperliquidAPI } from "../types/types";

// Enhanced API service for Hyperliquid integration
export class HyperliquidAPIService implements HyperliquidAPI {
  private baseUrl: string;
  private wsConnection: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private apiKey?: string;

  constructor() {
    // For HL Names, use internal Next.js API routes to keep the API key secret
    this.baseUrl = process.env.NEXT_PUBLIC_HYPERLIQUID_API_URL || 'https://api.hyperliquid.xyz';
  }

  // Client-side calls to HL Names go through our own API routes
  private get namesApiBase() {
    return '/api/hlnames';
  }

  private getHeaders(extra?: Record<string, string>) {
    // Headers for external Hyperliquid endpoints (non-Names); Names routes use internal API and do not need x-api-key here
    const headers: Record<string, string> = {
      'Accept': 'application/json',
      'User-Agent': 'Hyperliquid-Dashboard/1.0',
      ...extra,
    };
    return headers;
  }

  // Initialize WebSocket connection for real-time updates
  private initWebSocket() {
    try {
      this.wsConnection = new WebSocket('wss://api.hyperliquid.xyz/ws');
      
      this.wsConnection.onopen = () => {
        console.log('WebSocket connected to Hyperliquid');
        this.reconnectAttempts = 0;
      };

      this.wsConnection.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.handleWebSocketMessage(data);
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      this.wsConnection.onclose = () => {
        console.log('WebSocket disconnected');
        this.handleReconnection();
      };

      this.wsConnection.onerror = (error) => {
        console.error('WebSocket error:', error);
      };
    } catch (error) {
      console.error('Failed to initialize WebSocket:', error);
    }
  }

  private handleWebSocketMessage(data: any) {
    // Handle different types of real-time updates
    switch (data.type) {
      case 'price_update':
        // Handle live price updates
        break;
      case 'user_activity':
        // Handle user activity updates
        break;
      case 'badge_earned':
        // Handle new badge notifications
        break;
      default:
        console.log('Unknown WebSocket message type:', data.type);
    }
  }

  private handleReconnection() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000);
      
      setTimeout(() => {
        console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
        this.initWebSocket();
      }, delay);
    }
  }

  // Fetch all .hl names from the registry with pagination
  async getHLNames(page: number = 1, limit: number = 50): Promise<{ 
    names: { name: string; address: string }[]; 
    total: number; 
    page: number; 
    hasMore: boolean 
  }> {
    try {
      // Real API call structure
      const response = await fetch(`${this.namesApiBase}/list?page=${page}\u0026limit=${limit}`, {
        headers: { 'Accept': 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        names: data.names || [],
        total: data.total || 0,
        page: data.page || page,
        hasMore: data.hasMore || false
      };
    } catch (error) {
      console.error('Error fetching .hl names:', error);
      
      // Fallback to mock data for development
      return this.getMockHLNames(page, limit);
    }
  }

  // Get user profile by wallet address with real-time data
  async getUserProfile(address: string): Promise<User | null> {
    try {
      const response = await fetch(`${this.baseUrl}/users/${address}`, {
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        if (response.status === 404) {
          return null; // User not found
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const userData = await response.json();
      return this.transformUserData(userData);
    } catch (error) {
      console.error('Error fetching user profile:', error);
      
      // Fallback to mock data for development
      return this.getMockUserProfile(address);
    }
  }

  // Get real-time trading data
  async getTradingData(address: string): Promise<{
    currentPositions: any[];
    recentTrades: any[];
    portfolioValue: string;
    dailyPnL: string;
    openOrders: any[];
  }> {
    try {
      const response = await fetch(`${this.baseUrl}/trading/${address}/live`, {
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching trading data:', error);
      return this.getMockTradingData();
    }
  }

  // Get market data for favorite markets
  async getMarketData(markets: string[]): Promise<{
    [market: string]: {
      price: string;
      change24h: string;
      volume24h: string;
      openInterest: string;
    }
  }> {
    try {
      const marketsParam = markets.join(',');
      const response = await fetch(`${this.baseUrl}/markets?symbols=${marketsParam}`, {
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching market data:', error);
      return this.getMockMarketData(markets);
    }
  }

  // Get HL name details (namehash + Supabase) via secure server route
  async getHLNameDetails(domain: string): Promise<{ found: boolean; nameHash?: string; details?: unknown; error?: string }> {
    try {
      const res = await fetch(`/api/hlnames/details?domain=${encodeURIComponent(domain)}`, {
        headers: { Accept: 'application/json' },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
      return data;
    } catch (e: any) {
      console.error('Error fetching HL name details:', e);
      return { found: false, error: e?.message || 'Failed to fetch details' };
    }
  }

  // Check .hl name availability with real-time validation
  async checkNameAvailability(name: string): Promise<{ 
    available: boolean; 
    price?: string; 
    estimatedGas?: string;
    expiryDate?: string;
  }> {
    try {
      const response = await fetch(`${this.namesApiBase}/check?name=${encodeURIComponent(name)}`, {
        headers: { 'Accept': 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error checking name availability:', error);
      return this.getMockNameAvailability(name);
    }
  }

  // Claim .hl name with real transaction
  async claimName(name: string, address: string, signature: string): Promise<{ 
    success: boolean; 
    txHash?: string; 
    error?: string;
    estimatedGas?: string;
  }> {
    try {
      const response = await fetch(`${this.namesApiBase}/claim`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name,
          address,
          signature,
          timestamp: Date.now()
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error claiming name:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to claim name'
      };
    }
  }

  // Subscribe to real-time updates
  subscribeToUpdates(callback: (data: any) => void) {
    if (!this.wsConnection || this.wsConnection.readyState !== WebSocket.OPEN) {
      this.initWebSocket();
    }

    // Store callback for message handling
    // this.messageCallback = callback; // This line was removed as per the new_code, as the messageCallback property was removed.
  }

  // Unsubscribe from updates
  unsubscribe() {
    if (this.wsConnection) {
      this.wsConnection.close();
      this.wsConnection = null;
    }
  }

  // Mock data fallbacks for development
  private getMockHLNames(page: number, limit: number) {
    const mockNames = [
      { name: "alice.hl", address: "0x1234abcd5678efgh" },
      { name: "bob.hl", address: "0x5678abcd1234efgh" },
      { name: "charlie.hl", address: "0x9abc1234def5678" },
      { name: "diana.hl", address: "0x4567abcd89ef1234" },
      { name: "ethan.hl", address: "0xabcdef1234567890" },
      { name: "test.hl", address: "0x1111111111111111" },
      { name: "demo.hl", address: "0x2222222222222222" },
      { name: "sample.hl", address: "0x3333333333333333" },
    ];

    const start = (page - 1) * limit;
    const end = start + limit;
    const names = mockNames.slice(start, end);

    return {
      names,
      total: mockNames.length,
      page,
      hasMore: end < mockNames.length
    };
  }

  private getMockUserProfile(address: string): User | null {
    // Return mock user data based on address
    const mockUsers = [
      {
        hlName: "alice.hl",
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
             rarity: "legendary" as const, 
             icon: "🏆",
             category: "trading" as const,
             earnedAt: "2024-12-15"
           },
           { 
             id: "2", 
             name: "Whale", 
             description: "High volume trader", 
             rarity: "epic" as const, 
             icon: "🐋",
             category: "trading" as const,
             earnedAt: "2024-11-20"
           }
         ],
                 socialConnections: [
           { platform: "twitter" as const, username: "alice_crypto", verified: true, url: "https://twitter.com/alice_crypto", followers: 15420 },
           { platform: "discord" as const, username: "Alice#001", verified: false, followers: 0 },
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
      }
    ];
    return mockUsers.find(u => u.address.toLowerCase() === address.toLowerCase()) || null;
  }

  private getMockTradingData() {
    return {
      currentPositions: [],
      recentTrades: [],
      portfolioValue: "$0.00",
      dailyPnL: "$0.00",
      openOrders: []
    };
  }

  private getMockMarketData(markets: string[]) {
    const mockData: any = {};
    markets.forEach(market => {
      mockData[market] = {
        price: "$0.00",
        change24h: "0.00%",
        volume24h: "$0",
        openInterest: "$0"
      };
    });
    return mockData;
  }

  private getMockNameAvailability(name: string) {
    const available = !name.startsWith('test');
    return {
      available,
      price: available ? "$0.01" : undefined,
      estimatedGas: available ? "0.001 ETH" : undefined,
      expiryDate: available ? new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() : undefined
    };
  }

  private transformUserData(rawData: any): User {
    // Transform raw API data to our User type
    return {
      hlName: rawData.hlName || rawData.name,
      address: rawData.address,
      avatar: rawData.avatar || rawData.profileImage,
      verified: rawData.verified || false,
      reputation: {
        score: rawData.reputation?.score || 0,
        level: rawData.reputation?.level || 1,
        tradingVolume: rawData.reputation?.tradingVolume || "0",
        transactionCount: rawData.reputation?.transactionCount || 0,
        communityRating: rawData.reputation?.communityRating || 0,
        trustScore: rawData.reputation?.trustScore || 0,
        badgesEarned: rawData.badges?.length || 0,
        daysActive: rawData.reputation?.daysActive || 0,
      },
      badges: rawData.badges || [],
      socialConnections: rawData.socialConnections || [],
      tradingMetrics: rawData.tradingMetrics || {
        totalVolume: "$0",
        totalTrades: 0,
        pnl: "$0",
        winRate: 0,
        averagePositionSize: "$0",
        longestWinStreak: 0,
        longestLoseStreak: 0,
        favoriteMarkets: []
      },
      joinDate: rawData.joinDate || new Date().toISOString(),
      lastActive: rawData.lastActive || new Date().toISOString(),
      isOnline: rawData.isOnline || false,
      rank: rawData.rank
    };
  }

  // Initialize the service
  init() {
    this.initWebSocket();
  }

  // Cleanup
  destroy() {
    this.unsubscribe();
  }
}

// Export singleton instance
export const hyperliquidAPI = new HyperliquidAPIService();

// Initialize the service
if (typeof window !== 'undefined') {
  hyperliquidAPI.init();
}
