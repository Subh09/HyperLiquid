// Note: This service works with the existing WalletConnect component
// which handles the actual MetaMask connection

export interface UserProfile {
  id: string;
  walletAddress: string;
  hlUsername?: string;
  displayName?: string;
  email?: string;
  bio?: string;
  avatar?: string;
  socialLinks?: {
    twitter?: string;
    discord?: string;
    github?: string;
    telegram?: string;
    website?: string;
  };
  tradingPreferences?: {
    favoriteMarkets: string[];
    riskTolerance: 'low' | 'medium' | 'high';
    tradingStyle: 'scalping' | 'day-trading' | 'swing' | 'position';
  };
  verificationStatus: 'unverified' | 'pending' | 'verified';
  createdAt: string;
  lastLogin: string;
}

export interface WalletCheckResult {
  exists: boolean;
  hasHLName?: boolean;
  user?: Partial<UserProfile>;
  message?: string;
  action: 'create_profile' | 'update_profile' | 'add_hl_name';
}

export interface LoginResult {
  success: boolean;
  user: {
    id: string;
    walletAddress: string;
    hlUsername?: string;
    displayName?: string;
    verificationStatus: string;
    hasProfile: boolean;
  };
}

class AuthService {
  private baseURL = process.env.NEXT_PUBLIC_BACKEND_URL 
    ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth`
    : 'http://localhost:8000/api/auth';

  // Check if MetaMask is installed
  isMetaMaskInstalled(): boolean {
    return typeof window !== 'undefined' && typeof (window as any).ethereum !== 'undefined';
  }

  // Connect to MetaMask and get wallet address
  // This method expects the wallet to already be connected via WalletConnect component
  async connectMetaMask(): Promise<string> {
    if (!this.isMetaMaskInstalled()) {
      throw new Error('MetaMask is not installed');
    }

    // Check if wallet is already connected
    if (typeof window !== 'undefined' && (window as any).ethereum?.selectedAddress) {
      return (window as any).ethereum.selectedAddress;
    }

    throw new Error('Please connect your wallet using the WalletConnect component first');
  }

  // Login user with wallet address
  async login(walletAddress: string): Promise<LoginResult> {
    try {
      console.log('🔐 Attempting login for wallet:', walletAddress);
      console.log('📍 Backend URL:', this.baseURL);
      
      const response = await fetch(`${this.baseURL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ walletAddress }),
      });

      console.log('📡 Response status:', response.status);
      console.log('📡 Response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to parse error response' }));
        console.error('❌ Login failed:', errorData);
        throw new Error(errorData.error || errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('✅ Login successful:', result);
      return result;
    } catch (error) {
      console.error('❌ Login error:', error);
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Backend server is not running. Please start the backend server first.');
      }
      throw error;
    }
  }

  // Check wallet status and get user info
  async checkWallet(walletAddress: string): Promise<WalletCheckResult> {
    try {
      const response = await fetch(`${this.baseURL}/check-wallet/${walletAddress}`);
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to check wallet');
      }

      return await response.json();
    } catch (error) {
      console.error('Wallet check error:', error);
      throw error;
    }
  }

  // Get user profile
  async getProfile(walletAddress: string): Promise<UserProfile> {
    try {
      const response = await fetch(`${this.baseURL}/profile/${walletAddress}`);
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to fetch profile');
      }

      const result = await response.json();
      return result.user;
    } catch (error) {
      console.error('Profile fetch error:', error);
      throw error;
    }
  }

  // Update user profile
  async updateProfile(profileData: Partial<UserProfile> & { walletAddress: string }): Promise<UserProfile> {
    try {
      const response = await fetch(`${this.baseURL}/profile`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update profile');
      }

      const result = await response.json();
      return result.user;
    } catch (error) {
      console.error('Profile update error:', error);
      throw error;
    }
  }

  // Search for HL username
  async searchHLUsername(username: string): Promise<{ exists: boolean; user?: Partial<UserProfile>; message?: string }> {
    try {
      const response = await fetch(`${this.baseURL}/search-hl/${username}`);
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to search username');
      }

      return await response.json();
    } catch (error) {
      console.error('Username search error:', error);
      throw error;
    }
  }

  // Get profile by .hl username
  async getProfileByHLName(hlUsername: string): Promise<{ exists: boolean; user?: UserProfile }> {
    try {
      const response = await fetch(`${this.baseURL}/profile-by-hl/${encodeURIComponent(hlUsername)}`);

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to fetch profile');
      }

      return await response.json();
    } catch (error) {
      console.error('Profile by HL name error:', error);
      throw error;
    }
  }

  // Delete user profile
  async deleteProfile(walletAddress: string): Promise<{ success: boolean }> {
    try {
      const response = await fetch(`${this.baseURL}/profile/${walletAddress}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ callerAddress: walletAddress }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to delete profile');
      }

      return await response.json();
    } catch (error) {
      console.error('Profile delete error:', error);
      throw error;
    }
  }
}

export const authService = new AuthService();
