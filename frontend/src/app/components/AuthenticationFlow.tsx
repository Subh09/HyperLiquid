"use client";

import React, { useState, useEffect } from 'react';
import { authService, UserProfile, WalletCheckResult } from '../services/authService';
import { ProfileForm } from './ProfileForm';
import { UserProfileDisplay } from './UserProfileDisplay';
import { Wallet, AlertCircle, CheckCircle, Loader2, UserPlus, UserCheck, ArrowLeft } from 'lucide-react';

interface AuthenticationFlowProps {
  onComplete: () => void;
}

type FlowState = 'initial' | 'connecting' | 'checking' | 'no_profile' | 'has_profile' | 'editing' | 'error';

export function AuthenticationFlow({ onComplete }: AuthenticationFlowProps) {
  const [mounted, setMounted] = useState(false);
  const [flowState, setFlowState] = useState<FlowState>('initial');
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [walletCheckResult, setWalletCheckResult] = useState<WalletCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Check if MetaMask is installed (only after mount)
  const [isMetaMaskInstalled, setIsMetaMaskInstalled] = useState(false);

  // Set mounted state and check MetaMask after hydration
  useEffect(() => {
    setMounted(true);
    setIsMetaMaskInstalled(authService.isMetaMaskInstalled());
  }, []);

  // Check if wallet is already connected on mount and listen for changes
  useEffect(() => {
    if (!mounted) return;
    
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      // Check initial connection
      if ((window as any).ethereum.selectedAddress) {
        const address = (window as any).ethereum.selectedAddress;
        setWalletAddress(address);
        // Automatically continue with authentication if wallet is already connected
        continueAuthentication(address);
      }

      // Listen for account changes
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length > 0) {
          const address = accounts[0];
          setWalletAddress(address);
          setFlowState('connecting');
          continueAuthentication(address);
        } else {
          // Wallet disconnected
          setWalletAddress(null);
          setUserProfile(null);
          setFlowState('initial');
        }
      };

      // Listen for chain changes
      const handleChainChanged = () => {
        // Reload page on chain change
        window.location.reload();
      };

      (window as any).ethereum.on('accountsChanged', handleAccountsChanged);
      (window as any).ethereum.on('chainChanged', handleChainChanged);

      // Cleanup listeners
      return () => {
        if ((window as any).ethereum) {
          (window as any).ethereum.removeListener('accountsChanged', handleAccountsChanged);
          (window as any).ethereum.removeListener('chainChanged', handleChainChanged);
        }
      };
    }
  }, [mounted]);

  const handleConnectWallet = async () => {
    if (!isMetaMaskInstalled) {
      setError('MetaMask is not installed. Please install MetaMask first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setFlowState('connecting');

    try {
      // Check if wallet is already connected via WalletConnect
      if (typeof window !== 'undefined' && (window as any).ethereum?.selectedAddress) {
        const address = (window as any).ethereum.selectedAddress;
        setWalletAddress(address);
        
        // Continue with authentication flow
        await continueAuthentication(address);
      } else {
        // Show instructions to connect via WalletConnect
        setError('Please connect your wallet using the WalletConnect button in the header first, then try again.');
        setFlowState('error');
      }
    } catch (error) {
      console.error('Authentication error:', error);
      setError(error instanceof Error ? error.message : 'Failed to connect wallet');
      setFlowState('error');
    } finally {
      setIsLoading(false);
    }
  };

  const continueAuthentication = async (address: string) => {
    try {
      // Login user
      await authService.login(address);
      
      // Check wallet status
      setFlowState('checking');
      const checkResult = await authService.checkWallet(address);
      setWalletCheckResult(checkResult);

      if (checkResult.exists) {
        if (checkResult.hasHLName) {
          // User has profile with HL username - show input form for updates
          const profile = await authService.getProfile(address);
          setUserProfile(profile);
          setFlowState('has_profile');
        } else {
          // User exists but no HL username - show input form to add username
          setFlowState('no_profile');
        }
      } else {
        // No user data found - show input form to create profile
        setFlowState('no_profile');
      }
    } catch (error) {
      console.error('Authentication error:', error);
      setError(error instanceof Error ? error.message : 'Failed to continue authentication');
      setFlowState('error');
    }
  };

  const handleProfileUpdate = async (profile: UserProfile) => {
    setUserProfile(profile);
    setFlowState('has_profile');
  };

  const handleEditProfile = () => {
    setFlowState('editing');
  };

  const handleCancelEdit = () => {
    if (userProfile) {
      setFlowState('has_profile');
    } else {
      setFlowState('no_profile');
    }
  };

  const handleComplete = () => {
    onComplete();
  };

  const handleRetry = () => {
    setFlowState('initial');
    setError(null);
    setWalletAddress(null);
    setUserProfile(null);
    setWalletCheckResult(null);
  };

  const renderInitialState = () => (
    <div className="text-center space-y-6">
      <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
        <Wallet className="w-10 h-10 text-primary" />
      </div>
      
      <div>
        <h2 className="text-2xl font-bold text-text mb-2">Complete Your Profile</h2>
        <p className="text-textSecondary max-w-md mx-auto">
          To continue, please connect your MetaMask wallet using the WalletConnect button in the header above, then click the button below.
        </p>
      </div>

      {!isMetaMaskInstalled && (
        <div className="p-4 bg-yellow-100 border border-yellow-300 rounded-lg text-yellow-800">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-4 h-4" />
            <span className="font-medium">MetaMask Required</span>
          </div>
          <p className="text-sm">
            Please install MetaMask to continue. You can download it from{' '}
            <a
              href="https://metamask.io/download/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-700 underline hover:no-underline"
            >
              metamask.io
            </a>
          </p>
        </div>
      )}

      <div className="p-4 bg-blue-100 border border-blue-300 rounded-lg text-blue-800">
        <div className="flex items-center gap-2 mb-2">
          <CheckCircle className="w-4 h-4" />
          <span className="font-medium">Step 1: Connect Wallet</span>
        </div>
        <p className="text-sm">
          Use the WalletConnect button in the header to connect your MetaMask wallet first.
        </p>
      </div>

      <button
        onClick={handleConnectWallet}
        disabled={!isMetaMaskInstalled || isLoading}
        className="px-8 py-3 bg-primary hover:bg-primaryHover text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Checking Wallet...
          </>
        ) : (
          <>
            <Wallet className="w-4 h-4" />
            Continue with Connected Wallet
          </>
        )}
      </button>
    </div>
  );

  const renderConnectingState = () => (
    <div className="text-center space-y-6">
      <div className="w-20 h-20 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
      </div>
      
      <div>
        <h2 className="text-2xl font-bold text-text mb-2">Connecting to MetaMask</h2>
        <p className="text-textSecondary">
          Please approve the connection in your MetaMask wallet.
        </p>
      </div>
    </div>
  );

  const renderCheckingState = () => (
    <div className="text-center space-y-6">
      <div className="w-20 h-20 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
      </div>
      
      <div>
        <h2 className="text-2xl font-bold text-text mb-2">Checking Your Profile</h2>
        <p className="text-textSecondary">
          We&apos;re checking if you have an existing profile...
        </p>
      </div>
    </div>
  );

  const renderNoProfileState = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-20 h-20 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <UserPlus className="w-10 h-10 text-blue-600" />
        </div>
        
        <h2 className="text-2xl font-bold text-text mb-2">
          {walletCheckResult?.exists ? 'Complete Your Profile' : 'Welcome to Hyperliquid!'}
        </h2>
        <p className="text-textSecondary">
          {walletCheckResult?.exists 
            ? 'You have a wallet but need to set up your HL username and profile details.'
            : 'It looks like this is your first time here. Let\'s set up your profile.'
          }
        </p>
      </div>

      <ProfileForm
        walletAddress={walletAddress!}
        initialProfile={walletCheckResult?.user}
        onProfileUpdate={handleProfileUpdate}
        onCancel={() => setFlowState('initial')}
      />
    </div>
  );

  const renderHasProfileState = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
          <UserCheck className="w-10 h-10 text-green-600" />
        </div>
        
        <h2 className="text-2xl font-bold text-text mb-2">Profile Found!</h2>
        <p className="text-textSecondary">
          We found your existing profile. You can view your details below or edit them.
        </p>
      </div>

      {userProfile && (
        <UserProfileDisplay
          profile={userProfile}
          onEdit={handleEditProfile}
        />
      )}

      <div className="text-center space-y-4">
        <button
          onClick={handleEditProfile}
          className="px-6 py-2 border border-border rounded-lg text-text hover:bg-bg1 transition-colors mr-4"
        >
          Edit Profile
        </button>
        <button
          onClick={handleComplete}
          className="px-6 py-2 bg-primary hover:bg-primaryHover text-white rounded-lg font-medium transition-colors"
        >
          Continue to Dashboard
        </button>
      </div>
    </div>
  );

  const renderEditingState = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={handleCancelEdit}
          className="flex items-center gap-2 text-textSecondary hover:text-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Profile
        </button>
      </div>

      <ProfileForm
        walletAddress={walletAddress!}
        initialProfile={userProfile || undefined}
        onProfileUpdate={handleProfileUpdate}
        onCancel={handleCancelEdit}
      />
    </div>
  );

  const renderErrorState = () => (
    <div className="text-center space-y-6">
      <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center">
        <AlertCircle className="w-10 h-10 text-red-600" />
      </div>
      
      <div>
        <h2 className="text-2xl font-bold text-text mb-2">Something Went Wrong</h2>
        <p className="text-textSecondary mb-4">
          {error || 'An unexpected error occurred. Please try again.'}
        </p>
      </div>

      {error?.includes('connect your wallet') && (
        <div className="p-4 bg-blue-100 border border-blue-300 rounded-lg text-blue-800 max-w-md mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-4 h-4" />
            <span className="font-medium">Wallet Connection Required</span>
          </div>
          <p className="text-sm">
            Please use the WalletConnect button in the header above to connect your MetaMask wallet first.
          </p>
        </div>
      )}

      <div className="flex gap-4 justify-center">
        <button
          onClick={handleRetry}
          className="px-6 py-2 bg-primary hover:bg-primaryHover text-white rounded-lg font-medium transition-colors"
        >
          Try Again
        </button>
        <button
          onClick={() => setFlowState('initial')}
          className="px-6 py-2 border border-border rounded-lg text-text hover:bg-bg1 transition-colors"
        >
          Start Over
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (flowState) {
      case 'initial':
        return renderInitialState();
      case 'connecting':
        return renderConnectingState();
      case 'checking':
        return renderCheckingState();
      case 'no_profile':
        return renderNoProfileState();
      case 'has_profile':
        return renderHasProfileState();
      case 'editing':
        return renderEditingState();
      case 'error':
        return renderErrorState();
      default:
        return renderInitialState();
    }
  };

  // Don't render until after hydration to prevent mismatch
  if (!mounted) {
    return (
      <div className="min-h-screen bg-background text-text flex items-center justify-center p-4">
        <div className="w-full max-w-4xl text-center">
          <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
          </div>
          <p className="text-textSecondary">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {renderContent()}
      </div>
    </div>
  );
}
