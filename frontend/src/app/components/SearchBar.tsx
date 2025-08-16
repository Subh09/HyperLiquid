import React, { useState, useEffect } from "react";
import { UserFromAPI } from "../types/types";
import { cn } from "../utils/cn";
import { Search, Filter, TrendingUp, Users, Award, Star } from "lucide-react";

interface SearchBarProps {
  users: UserFromAPI[];
  onSearch: (query: string) => void;
  onUserSelect: (user: UserFromAPI) => void;
  loading?: boolean;
}

export function SearchBar({ users, onSearch, onUserSelect, loading = false }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState<UserFromAPI[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filters, setFilters] = useState({
    verified: false,
    minReputation: 0,
    badgeFilter: [] as string[],
    tradingVolume: "",
    sortBy: "reputation" as "reputation" | "volume" | "recent" | "name"
  });

  useEffect(() => {
    if (searchTerm.length === 0) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const filtered = users.filter(user =>
      user.hlName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.badges.some(badge =>
        badge.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

    setSuggestions(filtered.slice(0, 5));
    setShowSuggestions(true);
  }, [searchTerm, users]);

  const handleSearch = () => {
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  useEffect(() => {
    // Auto-search when filters change (only if there are users to filter)
    if (users.length > 0) {
      handleSearch();
    }
  }, [filters]);

  const handleSuggestionClick = (user: UserFromAPI) => {
    setSearchTerm(user.hlName);
    setShowSuggestions(false);
    onUserSelect(user);
  };

  const clearFilters = () => {
    setFilters({
      verified: false,
      minReputation: 0,
      badgeFilter: [],
      tradingVolume: "",
      sortBy: "reputation"
    });
    setSearchTerm("");
    onSearch(""); // Clear search results
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Main Search Input */}
      <div className="relative mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary" />
          <input
            type="text"
            placeholder="Search by .hl name (e.g., loop.hl)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={handleKeyPress}
            onFocus={() => setShowSuggestions(true)}
            disabled={loading}
            className="w-full pl-12 pr-4 py-4 bg-surface border border-border rounded-xl text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-50"
          />
          {loading && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
            </div>
          )}
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          disabled={loading || !searchTerm.trim()}
          className="mt-3 w-full bg-primary hover:bg-primaryHover disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors"
        >
          {loading ? "Searching..." : "Search .hl Name"}
        </button>

        {/* Search Suggestions */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-xl shadow-2xl z-10 max-h-80 overflow-y-auto">
            {suggestions.map((user) => (
              <div
                key={user.hlName}
                onClick={() => handleSuggestionClick(user)}
                className="flex items-center gap-3 p-3 hover:bg-bg1 cursor-pointer transition-colors border-b border-border last:border-b-0"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primaryHover rounded-full flex items-center justify-center text-white font-bold">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.hlName} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    user.hlName.charAt(0).toUpperCase()
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-text">{user.hlName}</div>
                  <div className="text-sm text-textSecondary">
                    {user.address.slice(0, 6)}...{user.address.slice(-4)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-text">{user.reputation.score.toLocaleString()}</div>
                  <div className="text-xs text-textSecondary">Reputation</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Filters Section - Only show when there are users to filter */}
      {users.length > 0 && (
        <div className="bg-surface border border-border rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-textSecondary" />
            <h3 className="text-lg font-semibold text-text">Filters & Sorting</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Verification Filter */}
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Verification Status
              </label>
              <select
                value={filters.verified ? "verified" : "all"}
                onChange={(e) => setFilters(prev => ({ ...prev, verified: e.target.value === "verified" }))}
                className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
                aria-label="Verification status filter"
              >
                <option value="all">All Users</option>
                <option value="verified">Verified Only</option>
              </select>
            </div>

            {/* Reputation Filter */}
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Min Reputation
              </label>
              <select
                value={filters.minReputation}
                onChange={(e) => setFilters(prev => ({ ...prev, minReputation: parseInt(e.target.value) }))}
                className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
                aria-label="Minimum reputation filter"
              >
                <option value={0}>Any</option>
                <option value={1000}>1,000+</option>
                <option value={2500}>2,500+</option>
                <option value={5000}>5,000+</option>
                <option value={8000}>8,000+</option>
              </select>
            </div>

            {/* Badge Category Filter */}
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Badge Category
              </label>
              <select
                value={filters.badgeFilter[0] || ""}
                onChange={(e) => setFilters(prev => ({
                  ...prev,
                  badgeFilter: e.target.value ? [e.target.value] : []
                }))}
                className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
                aria-label="Badge category filter"
              >
                <option value="">Any Category</option>
                <option value="trading">Trading</option>
                <option value="community">Community</option>
                <option value="achievement">Achievement</option>
                <option value="governance">Governance</option>
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Sort By
              </label>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters(prev => ({
                  ...prev,
                  sortBy: e.target.value as "reputation" | "volume" | "recent" | "name"
                }))}
                className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
                aria-label="Sort by filter"
              >
                <option value="reputation">Reputation</option>
                <option value="volume">Trading Volume</option>
                <option value="recent">Recently Active</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-sm">
              <Users className="w-4 h-4 text-blue-400" />
              <span className="text-textSecondary">Total:</span>
              <span className="font-medium text-text">{users.length}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-textSecondary">Verified:</span>
              <span className="font-medium text-text">{users.filter(u => u.verified).length}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="text-textSecondary">Online:</span>
              <span className="font-medium text-text">{users.filter(u => u.isOnline).length}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Award className="w-4 h-4 text-purple-400" />
              <span className="text-textSecondary">Badges:</span>
              <span className="font-medium text-text">{users.reduce((sum, u) => sum + u.badges.length, 0)}</span>
            </div>
          </div>

          {/* Clear Filters Button */}
          <div className="flex justify-end mt-4">
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-sm text-textSecondary hover:text-text transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
