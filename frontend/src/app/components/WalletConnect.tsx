"use client";

import React, { useState, useEffect } from "react";
import { cn } from "../utils/cn";
import { Wallet, X, CheckCircle, AlertCircle, Loader2, ExternalLink, ChevronRight, Copy, LogOut, Settings, Shield, Activity } from "lucide-react";
import { hyperliquidAPI } from "../services/hyperliquidAPI";

type WalletProvider = 'metamask' | 'walletconnect' | 'coinbase';
type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error';
type ClaimStatus = 'idle' | 'checking' | 'available' | 'unavailable' | 'claiming' | 'success' | 'error';

interface WalletState {
  address: string | null;
  provider: WalletProvider | null;
  isConnected: boolean;
  chainId: number | null;
  balance: string | null;
}

export function WalletConnect() {
  // Avoid SSR/CSR mismatch by rendering only after mount for window-dependent UI
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Wallet connection state
  const [walletState, setWalletState] = useState<WalletState>({
    address: null,
    provider: null,
    isConnected: false,
    chainId: null,
    balance: null
  });

  // Connection status
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('disconnected');
  const [connectionError, setConnectionError] = useState<string | null>(null);

  // .hl name claiming state
  const [claimName, setClaimName] = useState<string>('');
  const [claimStatus, setClaimStatus] = useState<ClaimStatus>('idle');
  const [claimPrice, setClaimPrice] = useState<string>('');
  const [claimTxHash, setClaimTxHash] = useState<string>('');
  const [claimError, setClaimError] = useState<string | null>(null);

  // UI state
  const [showClaimForm, setShowClaimForm] = useState(false);
  const [showSlidePanel, setShowSlidePanel] = useState(false);

  // Detect MetaMask after mount instead of at SSR time
  const [isMetaMaskInstalled, setIsMetaMaskInstalled] = useState(false);
  useEffect(() => {
    setIsMetaMaskInstalled(typeof window !== 'undefined' && typeof (window as any).ethereum !== 'undefined');
  }, []);

  // Check if wallet is already connected on mount (after mounted)
  useEffect(() => {
    if (!mounted) return;
    checkExistingConnection();
    // eslint-disable-next-line
  }, [mounted]);

  const checkExistingConnection = async () => {
    if (typeof window === 'undefined') return;
    if ((window as any).ethereum?.selectedAddress) {
      const address = (window as any).ethereum.selectedAddress as string;
      const chainId = parseInt(((window as any).ethereum?.chainId || '1') as string, 16);

      setWalletState({
        address,
        provider: 'metamask',
        isConnected: true,
        chainId,
        balance: null
      });
      setConnectionStatus('connected');

      // Get balance
      try {
        if ((window as any).ethereum) {
          const balance = await (window as any).ethereum.request({
            method: 'eth_getBalance',
            params: [address, 'latest']
          });
          setWalletState(prev => ({
            ...prev,
            balance: (parseInt(balance, 16) / 1e18).toFixed(4)
          }));
        }
      } catch (error) {
        console.error('Error fetching balance:', error);
      }
    }
  };

  // Connect to MetaMask
  const connectMetaMask = async () => {
    if (!isMetaMaskInstalled) {
      setConnectionError('MetaMask is not installed. Please install MetaMask first.');
      setConnectionStatus('error');
      return;
    }

    try {
      setConnectionStatus('connecting');
      setConnectionError(null);

      if (!(window as any).ethereum) throw new Error('MetaMask not available');
      const accounts: string[] = await (window as any).ethereum.request({
        method: 'eth_requestAccounts'
      });

      if (accounts.length > 0) {
        const address = accounts[0];
        const chainId = parseInt((((window as any).ethereum?.chainId) || '1') as string, 16);

        setWalletState({
          address,
          provider: 'metamask',
          isConnected: true,
          chainId,
          balance: null
        });
        setConnectionStatus('connected');

        // Get balance
        try {
          if ((window as any).ethereum) {
            const balance = await (window as any).ethereum.request({
              method: 'eth_getBalance',
              params: [address, 'latest']
            });
            setWalletState(prev => ({
              ...prev,
              balance: (parseInt(balance, 16) / 1e18).toFixed(4)
            }));
          }
        } catch (error) {
          console.error('Error fetching balance:', error);
        }

        // Listen for account and chain changes
        if ((window as any).ethereum) {
          (window as any).ethereum.on('accountsChanged', handleAccountsChanged);
          (window as any).ethereum.on('chainChanged', handleChainChanged);
        }
      }
    } catch (error: any) {
      console.error('Error connecting to MetaMask:', error);
      setConnectionError(error.message || 'Failed to connect to MetaMask');
      setConnectionStatus('error');
    }
  };

  // Handle account changes
  const handleAccountsChanged = (accounts: string[]) => {
    if (accounts.length === 0) {
      disconnectWallet();
    } else {
      setWalletState(prev => ({
        ...prev,
        address: accounts[0]
      }));
    }
  };

  // Handle chain changes
  const handleChainChanged = (_chainId: string) => {
    if (typeof window !== 'undefined') window.location.reload();
  };

  // Disconnect wallet
  const disconnectWallet = () => {
    if (walletState.provider === 'metamask' && isMetaMaskInstalled && (window as any).ethereum) {
      (window as any).ethereum.removeListener('accountsChanged', handleAccountsChanged);
      (window as any).ethereum.removeListener('chainChanged', handleChainChanged);
    }

    setWalletState({
      address: null,
      provider: null,
      isConnected: false,
      chainId: null,
      balance: null
    });
    setConnectionStatus('disconnected');
    setConnectionError(null);
    setShowClaimForm(false);
    setClaimStatus('idle');
    setClaimName('');
    setClaimPrice('');
    setClaimTxHash('');
    setClaimError(null);
    setShowSlidePanel(false);
  };

  // Copy address to clipboard
  const copyAddress = async () => {
    if (walletState.address) {
      try {
        await navigator.clipboard.writeText(walletState.address);
        // You could add a toast notification here
      } catch (error) {
        console.error('Failed to copy address:', error);
      }
    }
  };

  // Check .hl name availability
  const checkNameAvailability = async () => {
    if (!claimName.trim()) return;

    try {
      setClaimStatus('checking');
      setClaimError(null);

      const result = await hyperliquidAPI.checkNameAvailability(claimName.trim());
      if (result.available) {
        setClaimStatus('available');
        setClaimPrice(result.price || 'Free');
      } else {
        setClaimStatus('unavailable');
      }
    } catch (error: any) {
      console.error('Error checking name availability:', error);
      setClaimError(error.message || 'Failed to check name availability');
      setClaimStatus('error');
    }
  };

  // Claim .hl name
  const handleClaimName = async () => {
    if (!walletState.address || !claimName.trim()) return;

    try {
      setClaimStatus('claiming');
      setClaimError(null);

      // For now, we'll use the mock API
      // In production, this would interact with the blockchain
      const result = await hyperliquidAPI.claimName(
        claimName.trim(),
        walletState.address,
        'mock-signature' // Replace with real signature in production
      );

      if (result.success) {
        setClaimStatus('success');
        setClaimTxHash(result.txHash || 'Mock Transaction');
      } else {
        setClaimStatus('error');
        setClaimError(result.error || 'Failed to claim name');
      }
    } catch (error: any) {
      console.error('Error claiming name:', error);
      setClaimStatus('error');
      setClaimError(error.message || 'Failed to claim name');
    }
  };

  // Format address for display
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  // Get status icon
  const getStatusIcon = () => {
    switch (connectionStatus) {
      case 'connected':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'connecting':
        return <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      default:
        return <Wallet className="w-4 h-4 text-textSecondary" />;
    }
  };

  // Get claim status icon
  const getClaimStatusIcon = () => {
    switch (claimStatus) {
      case 'available':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'unavailable':
        return <X className="w-5 h-5 text-red-400" />;
      case 'claiming':
        return <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      default:
        return null;
    }
  };

  return (
    <div className="relative">
      {!mounted ? null : !walletState.isConnected ? (
        <>
          {/* Connect Wallet Button */}
          <div className="space-y-3">
            <button
              onClick={connectMetaMask}
              disabled={connectionStatus === 'connecting'}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200",
                "bg-primary hover:bg-primaryHover text-white shadow-sm",
                "disabled:opacity-50 disabled:cursor-not-allowed"
              )}
            >
              {getStatusIcon()}
              {connectionStatus === 'connecting' ? 'Connecting...' : 'Connect Wallet'}
            </button>

            {connectionError && (
              <div className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg p-3">
                {connectionError}
              </div>
            )}

            {!isMetaMaskInstalled && (
              <div className="text-xs text-textSecondary text-center">
                <a
                  href="https://metamask.io/download/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline flex items-center gap-1 justify-center"
                >
                  Install MetaMask
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          {/* Connected Wallet State */}
          <div className="space-y-3">
            {/* Wallet Info - Clickable to open slide panel */}
            <button
              onClick={() => setShowSlidePanel(true)}
              className="w-full bg-bg1 border border-border rounded-lg p-3 hover:bg-surface transition-colors text-left"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {getStatusIcon()}
                  <span className="text-sm font-medium text-text">
                    {walletState.provider === 'metamask' ? 'MetaMask' : 'Wallet'}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-textSecondary" />
              </div>
              <div className="space-y-1">
                <div className="text-xs text-textSecondary">
                  Address: {formatAddress(walletState.address!)}
                </div>
                {walletState.balance && (
                  <div className="text-xs text-textSecondary">
                    Balance: {walletState.balance} ETH
                  </div>
                )}
                {walletState.chainId && (
                  <div className="text-xs text-textSecondary">
                    Chain ID: {walletState.chainId}
                  </div>
                )}
              </div>
            </button>
          </div>
        </>
      )}

      {/* Slide-out Panel */}
      {showSlidePanel && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={() => setShowSlidePanel(false)}
          />

          {/* Slide Panel */}
          <div className={cn(
            "fixed right-0 top-0 h-[90vh] w-96 max-w-[90vw] bg-surface border-l border-border shadow-2xl z-50 transform transition-transform duration-300 ease-in-out",
            showSlidePanel ? "translate-x-0" : "translate-x-full"
          )}>
            {/* Panel Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold text-text">Wallet Details</h2>
              <button
                onClick={() => setShowSlidePanel(false)}
                className="p-2 hover:bg-bg1 rounded-lg transition-colors"
                title="Close panel"
              >
                <X className="w-5 h-5 text-textSecondary" />
              </button>
            </div>

            {/* Panel Content */}
            <div className="p-6 space-y-6 overflow-y-auto h-full">
              {/* Wallet Status */}
              <div className="bg-bg1 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text">Connected</h3>
                    <p className="text-sm text-textSecondary">MetaMask</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-textSecondary">Status</span>
                    <span className="text-sm font-medium text-green-400">Active</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-textSecondary">Network</span>
                    <span className="text-sm font-medium text-text">
                      {walletState.chainId === 1 ? 'Ethereum Mainnet' : `Chain ${walletState.chainId}`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Address Section */}
              <div className="bg-bg1 rounded-lg p-4">
                <h3 className="font-semibold text-text mb-3">Wallet Address</h3>
                <div className="flex items-center gap-2 p-3 bg-surface border border-border rounded-lg">
                  <span className="font-mono text-sm text-text flex-1 break-all">
                    {walletState.address}
                  </span>
                  <button
                    onClick={copyAddress}
                    className="p-2 hover:bg-bg1 rounded-lg transition-colors"
                    title="Copy address"
                  >
                    <Copy className="w-4 h-4 text-textSecondary" />
                  </button>
                </div>
                <div className="flex gap-2 mt-3">
                  <a
                    href={`https://etherscan.io/address/${walletState.address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary hover:text-primaryHover transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View on Etherscan
                  </a>
                </div>
              </div>

              {/* Balance Section */}
              {walletState.balance && (
                <div className="bg-bg1 rounded-lg p-4">
                  <h3 className="font-semibold text-text mb-3">Balance</h3>
                  <div className="text-2xl font-bold text-text mb-2">
                    {walletState.balance} ETH
                  </div>
                  <div className="text-sm text-textSecondary">
                    ≈ ${(parseFloat(walletState.balance) * 2000).toFixed(2)} USD
                  </div>
                </div>
              )}

              {/* .hl Name Claiming */}
              <div className="bg-bg1 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-text">Claim .hl Name</h3>
                  <button
                    onClick={() => setShowClaimForm(!showClaimForm)}
                    className="text-sm text-primary hover:text-primaryHover transition-colors"
                  >
                    {showClaimForm ? 'Hide' : 'Show'}
                  </button>
                </div>

                {showClaimForm && (
                  <div className="space-y-3">
                    <div>
                      <input
                        type="text"
                        placeholder="Enter .hl name (e.g., myname)"
                        value={claimName}
                        onChange={(e) => setClaimName(e.target.value)}
                        className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-sm text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={checkNameAvailability}
                        disabled={!claimName.trim() || claimStatus === 'checking'}
                        className="flex-1 px-3 py-2 bg-surface border border-border rounded-lg text-sm text-text hover:bg-bg1 transition-colors disabled:opacity-50"
                      >
                        Check Availability
                      </button>
                    </div>

                    {/* Availability Status */}
                    {claimStatus !== 'idle' && (
                      <div className={cn(
                        "flex items-center gap-2 p-2 rounded-lg text-sm",
                        claimStatus === 'available' && "bg-green-400/10 border border-green-400/20",
                        claimStatus === 'unavailable' && "bg-red-400/10 border border-red-400/20",
                        claimStatus === 'error' && "bg-red-400/10 border border-red-400/20"
                      )}>
                        {getClaimStatusIcon()}
                        <span className="text-text">
                          {claimStatus === 'available' && `Available for ${claimPrice}`}
                          {claimStatus === 'unavailable' && 'Name not available'}
                          {claimStatus === 'error' && claimError}
                        </span>
                      </div>
                    )}

                    {/* Claim Button */}
                    {claimStatus === 'available' && (
                      <button
                        onClick={handleClaimName}
                        disabled={false}
                        className="w-full px-3 py-2 bg-primary hover:bg-primaryHover text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                      >
                        Claim Now
                      </button>
                    )}

                    {/* Success/Error Messages */}
                    {claimStatus === 'success' && (
                      <div className="bg-green-400/10 border border-green-400/20 rounded-lg p-3 text-sm text-green-400">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="w-4 h-4" />
                          <span className="font-medium">Name claimed successfully!</span>
                        </div>
                        {claimTxHash && (
                          <div className="text-xs">
                            Transaction: {claimTxHash}
                          </div>
                        )}
                      </div>
                    )}

                    {claimStatus === 'error' && claimError && (
                      <div className="bg-red-400/10 border border-red-400/20 rounded-lg p-3 text-sm text-red-400">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4" />
                          <span>{claimError}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="bg-bg1 rounded-lg p-4">
                <h3 className="font-semibold text-text mb-3">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-surface rounded-lg transition-colors">
                    <Settings className="w-4 h-4 text-textSecondary" />
                    <span className="text-sm text-text">Wallet Settings</span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-surface rounded-lg transition-colors">
                    <Shield className="w-4 h-4 text-textSecondary" />
                    <span className="text-sm text-text">Security</span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 text-left hover:bg-surface rounded-lg transition-colors">
                    <Activity className="w-4 h-4 text-textSecondary" />
                    <span className="text-sm text-text">Activity</span>
                  </button>
                </div>
              </div>

              {/* Disconnect Button */}
              <div className="pt-4 border-t border-border">
                <button
                  onClick={disconnectWallet}
                  className="w-full flex items-center gap-3 p-3 text-left hover:bg-red-500/10 rounded-lg transition-colors text-red-400"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">Disconnect Wallet</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
