"use client";

import React, { useState, useEffect } from "react";
import { UserModal } from "./components/UserModal";
import { UserCard } from "./components/UserCard";
import { SearchBar } from "./components/SearchBar";
import { WalletConnect } from "./components/WalletConnect";
import { ThemeToggle } from "./components/ThemeToggle";
import { AuthenticationFlow } from "./components/AuthenticationFlow";
import { HLNameResponse, UserFromAPI } from "./types/types";

export default function Home() {
  const [users, setUsers] = useState<UserFromAPI[]>([]);
  const [filtered, setFiltered] = useState<UserFromAPI[]>([]);
  const [selectedUser, setSelectedUser] = useState<UserFromAPI | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Function to search .hl names via the real API
  async function handleSearch(query: string) {
    if (!query) {
      setFiltered(users);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Call the real API endpoint
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'}/hlname/${query}`);

      if (!res.ok) {
        if (res.status === 404) {
          setFiltered([]); // No user found
          return;
        }
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const apiData: HLNameResponse = await res.json();

      // Transform API response to UserFromAPI type
      const apiUser: UserFromAPI = {
        hlName: apiData.name,
        address: apiData.addresses,
        verified: true, // API users are verified by default
        badges: [
          {
            id: "hl-verified",
            name: "HL Verified",
            description: "Verified Hyperliquid identity",
            rarity: "common",
            icon: "✓",
            category: "achievement",
            earnedAt: apiData.createdAt
          }
        ],
        reputation: {
          score: Math.floor(Math.random() * 1000) + 100, // Generate random score for demo
          level: Math.floor(Math.random() * 10) + 1,
          tradingVolume: "$0",
          transactionCount: 0,
          communityRating: 0,
          trustScore: 0,
          badgesEarned: 1,
          daysActive: Math.floor((Date.now() - new Date(apiData.createdAt).getTime()) / (1000 * 60 * 60 * 24))
        },
        socialConnections: [],
        tradingMetrics: {
          totalVolume: "$0",
          totalTrades: 0,
          pnl: "$0",
          winRate: 0,
          averagePositionSize: "$0",
          longestWinStreak: 0,
          longestLoseStreak: 0,
          favoriteMarkets: []
        },
        joinDate: apiData.createdAt,
        lastActive: new Date().toISOString(),
        isOnline: false,
        // Additional API fields
        expiration: apiData.expiration,
        namehash: apiData.namehash,
        controller: apiData.controller,
        owner: apiData.owner,
        primaryName: apiData.primaryName,
        createdAt: apiData.createdAt,
        isOnboarded: apiData.isOnboarded
      };

      setFiltered([apiUser]);
    } catch (err) {
      console.error("API lookup error:", err);
      setError(err instanceof Error ? err.message : "Failed to fetch user data");
      setFiltered([]);
    } finally {
      setLoading(false);
    }
  }

  // Function to handle user selection from search
  const handleUserSelect = (user: UserFromAPI) => {
    setSelectedUser(user);
  };

  // Handle authentication completion
  const handleAuthenticationComplete = () => {
    setIsAuthenticated(true);
  };

  // Show authentication flow if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-text">
        <header className="sticky top-0 z-20 bg-surface border-b border-border backdrop-blur">
          <div className="container mx-auto py-4 flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primaryHover bg-clip-text text-transparent">Hyperliquid Identity</h1>
              <span className="text-sm text-textSecondary font-medium">.hl Dashboard</span>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <WalletConnect />
            </div>
          </div>
        </header>
        <AuthenticationFlow onComplete={handleAuthenticationComplete} />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background text-text">
      <header className="sticky top-0 z-20 bg-surface border-b border-border backdrop-blur">
        <div className="container mx-auto py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primaryHover bg-clip-text text-transparent">Hyperliquid Identity</h1>
            <span className="text-sm text-textSecondary font-medium">.hl Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <WalletConnect />
          </div>
        </div>
      </header>
      <section className="text-center mt-10">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-text to-textSecondary bg-clip-text text-transparent">Discover .hl Identities</h2>
        <p className="text-lg text-textSecondary max-w-2xl mx-auto mb-8">
          Explore the Hyperliquid community through verified identities, reputation scores, and achievement badges.
        </p>
        <SearchBar
          users={users}
          onSearch={handleSearch}
          onUserSelect={handleUserSelect}
          loading={loading}
        />
        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-300 rounded-lg text-red-700">
            {error}
          </div>
        )}
      </section>
      <section className="container mx-auto my-12">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <StatCard label="Total Users" value={users.length.toString()} />
          <StatCard label="Total Volume" value="$8.2B" />
          <StatCard label="Unique Badges" value="45" />
          <StatCard label="Verified Users" value={`${users.length > 0 ? Math.round((users.filter(u => u.verified).length / users.length) * 100) : 0}%`} />
        </div>
        <div className="mb-6">
          <h3 className="text-2xl font-semibold">Search Results</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filtered.map((user) => (
            <UserCard
              key={user.hlName}
              user={user}
              onClick={() => setSelectedUser(user)}
            />
          ))}
          {filtered.length === 0 && !loading && (
            <div className="col-span-full text-center py-12">
              <h3>No users found</h3>
              <p>Try searching for a .hl name (e.g., "loop.hl")</p>
            </div>
          )}
          {loading && (
            <div className="col-span-full text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-textSecondary">Searching...</p>
            </div>
          )}
        </div>
      </section>
      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
      <footer className="bg-surface border-t border-border mt-16 py-8">
        <div className="container mx-auto grid md:grid-cols-3 gap-8 mb-6">
          <div>
            <h4 className="text-lg font-semibold mb-2">Hyperliquid Identity</h4>
            <p className="text-textSecondary">Showcasing the decentralized identity system for the Hyperliquid ecosystem.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-2">Resources</h4>
            <ul className="flex flex-col gap-2 text-textSecondary">
              <li><a href="https://hyperliquid.xyz" target="_blank" rel="noopener">Hyperliquid</a></li>
              <li><a href="https://docs.hyperliquid.xyz" target="_blank" rel="noopener">Documentation</a></li>
              <li><a href="https://discord.gg/hyperliquid" target="_blank" rel="noopener">Discord</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-2">Community</h4>
            <ul className="flex flex-col gap-2 text-textSecondary">
              <li><a href="https://twitter.com/hyperliquid_x" target="_blank" rel="noopener">Twitter</a></li>
              <li><a href="https://github.com/hyperliquid-dex" target="_blank" rel="noopener">GitHub</a></li>
              <li><a href="https://blog.hyperliquid.xyz" target="_blank" rel="noopener">Blog</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border text-center text-textSecondary mt-4 pt-2 text-sm">
          © 2024 Hyperliquid Identity Dashboard. Built for the community.
        </div>
      </footer>
    </main>
  );
}

// Stat card for stats section
function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-bg1 p-6 rounded-lg text-center border border-card transition-all">
      <div className="text-2xl font-bold text-text mb-1">{value}</div>
      <div className="text-sm text-textSecondary font-medium">{label}</div>
    </div>
  );
}
