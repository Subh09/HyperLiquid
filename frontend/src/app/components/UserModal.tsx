'use client'
import React from "react";
import { UserFromAPI } from "../types/types";
import { cn } from "../utils/cn";
import { X, ExternalLink, Star, TrendingUp, Users, Award, Activity, Clock, Hash, UserCheck } from "lucide-react";

interface UserModalProps {
  user: UserFromAPI;
  onClose: () => void;
}

export function UserModal({ user, onClose }: UserModalProps) {
  const getReputationColor = (score: number) => {
    if (score >= 8000) return "text-purple-400";
    if (score >= 6000) return "text-orange-400";
    if (score >= 4000) return "text-blue-400";
    if (score >= 2000) return "text-green-400";
    return "text-gray-400";
  };

  const getBadgeRarityColor = (rarity: string) => {
    switch (rarity) {
      case "legendary": return "bg-gradient-to-r from-yellow-400 to-orange-500";
      case "epic": return "bg-gradient-to-r from-purple-400 to-pink-500";
      case "rare": return "bg-gradient-to-r from-blue-400 to-cyan-500";
      default: return "bg-gray-500";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "trading": return "📈";
      case "community": return "👥";
      case "achievement": return "🏆";
      case "governance": return "🗳️";
      default: return "🎯";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  const formatRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "Yesterday";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
    return `${Math.floor(diffInDays / 365)} years ago`;
  };

  const formatExpiration = (expiration: string) => {
    const expDate = new Date(parseInt(expiration));
    const now = new Date();
    const diffTime = expDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "Expired";
    if (diffDays < 30) return `${diffDays} days`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months`;
    return `${Math.floor(diffDays / 365)} years`;
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-surface border border-border rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-primaryHover rounded-full flex items-center justify-center text-white text-3xl font-bold">
              {user.avatar ? (
                <img src={user.avatar} alt={user.hlName} className="w-full h-full rounded-full object-cover" />
              ) : (
                user.hlName.charAt(0).toUpperCase()
              )}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-text">{user.hlName}</h2>
              <div className="flex items-center gap-3 mt-1">
                {user.rank && (
                  <span className="bg-gradient-to-r from-primary to-primaryHover text-white px-3 py-1 rounded-full text-sm font-bold">
                    Rank #{user.rank}
                  </span>
                )}
                {user.verified && (
                  <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-medium">
                    ✓ Verified
                  </span>
                )}
                <div className="flex items-center gap-2">
                  <div className={cn(
                    "w-3 h-3 rounded-full",
                    user.isOnline ? "bg-green-400 animate-pulse" : "bg-gray-400"
                  )} />
                  <span className="text-sm text-textSecondary">
                    {user.isOnline ? "Online" : "Offline"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-bg1 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6 text-textSecondary" />
          </button>
        </div>

        <div className="p-6">
          {/* Address and Join Info */}
          <div className="mb-6">
            <p className="text-textSecondary font-mono text-sm mb-2">
              {user.address}
            </p>
            <div className="flex items-center gap-4 text-sm text-textSecondary">
              <span>Joined {formatDate(user.joinDate)}</span>
              <span>•</span>
              <span>Last active {formatRelativeTime(user.lastActive)}</span>
              <span>•</span>
              <span>{user.reputation.daysActive} days active</span>
            </div>
          </div>

          {/* API-specific Information */}
          {(user.expiration || user.namehash || user.controller || user.owner) && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-text mb-4 flex items-center gap-2">
                <Hash className="w-5 h-5 text-purple-400" />
                Domain Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {user.expiration && (
                  <div className="bg-bg1 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-textSecondary" />
                      <span className="text-sm text-textSecondary">Expiration</span>
                    </div>
                    <div className="text-lg font-semibold text-text">
                      {formatExpiration(user.expiration)}
                    </div>
                    <div className="text-xs text-textSecondary">
                      {formatDate(user.expiration)}
                    </div>
                  </div>
                )}
                {user.namehash && (
                  <div className="bg-bg1 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Hash className="w-4 h-4 text-textSecondary" />
                      <span className="text-sm text-textSecondary">Namehash</span>
                    </div>
                    <div className="text-sm font-mono text-text break-all">
                      {user.namehash}
                    </div>
                  </div>
                )}
                {user.controller && (
                  <div className="bg-bg1 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <UserCheck className="w-4 h-4 text-textSecondary" />
                      <span className="text-sm text-textSecondary">Controller</span>
                    </div>
                    <div className="text-sm font-mono text-text break-all">
                      {user.controller.slice(0, 6)}...{user.controller.slice(-4)}
                    </div>
                  </div>
                )}
                {user.owner && (
                  <div className="bg-bg1 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <UserCheck className="w-4 h-4 text-textSecondary" />
                      <span className="text-sm text-textSecondary">Owner</span>
                    </div>
                    <div className="text-sm font-mono text-text break-all">
                      {user.owner.slice(0, 6)}...{user.owner.slice(-4)}
                    </div>
                  </div>
                )}
                {user.isOnboarded !== undefined && (
                  <div className="bg-bg1 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <UserCheck className="w-4 h-4 text-textSecondary" />
                      <span className="text-sm text-textSecondary">Onboarding Status</span>
                    </div>
                    <div className={cn(
                      "text-lg font-semibold",
                      user.isOnboarded ? "text-green-400" : "text-yellow-400"
                    )}>
                      {user.isOnboarded ? "✓ Onboarded" : "Pending Onboarding"}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Reputation Section */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400" />
              Reputation & Stats
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-bg1 rounded-lg p-4 text-center">
                <div className={cn("text-2xl font-bold mb-1", getReputationColor(user.reputation.score))}>
                  {user.reputation.score.toLocaleString()}
                </div>
                <div className="text-sm text-textSecondary">Reputation Score</div>
              </div>
              <div className="bg-bg1 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-text mb-1">
                  {user.reputation.level}
                </div>
                <div className="text-sm text-textSecondary">Level</div>
              </div>
              <div className="bg-bg1 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-text mb-1">
                  {user.reputation.communityRating.toFixed(1)}
                </div>
                <div className="text-sm text-textSecondary">Community Rating</div>
              </div>
              <div className="bg-bg1 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-text mb-1">
                  {user.reputation.trustScore}
                </div>
                <div className="text-sm text-textSecondary">Trust Score</div>
              </div>
            </div>
          </div>

          {/* Trading Metrics */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              Trading Performance
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="bg-bg1 rounded-lg p-4 text-center">
                <div className="text-xl font-bold text-text mb-1">
                  {user.tradingMetrics.totalVolume}
                </div>
                <div className="text-sm text-textSecondary">Total Volume</div>
              </div>
              <div className="bg-bg1 rounded-lg p-4 text-center">
                <div className="text-xl font-bold text-text mb-1">
                  {user.tradingMetrics.totalTrades.toLocaleString()}
                </div>
                <div className="text-sm text-textSecondary">Total Trades</div>
              </div>
              <div className="bg-bg1 rounded-lg p-4 text-center">
                <div className={cn(
                  "text-xl font-bold mb-1",
                  user.tradingMetrics.pnl.startsWith("+") ? "text-green-400" : "text-red-400"
                )}>
                  {user.tradingMetrics.pnl}
                </div>
                <div className="text-sm text-textSecondary">Total PnL</div>
              </div>
              <div className="bg-bg1 rounded-lg p-4 text-center">
                <div className="text-xl font-bold text-text mb-1">
                  {user.tradingMetrics.winRate}%
                </div>
                <div className="text-sm text-textSecondary">Win Rate</div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-bg1 rounded-lg p-4">
                <div className="text-sm text-textSecondary mb-2">Average Position Size</div>
                <div className="text-lg font-semibold text-text">{user.tradingMetrics.averagePositionSize}</div>
              </div>
              <div className="bg-bg1 rounded-lg p-4">
                <div className="text-sm text-textSecondary mb-2">Longest Win Streak</div>
                <div className="text-lg font-semibold text-green-400">{user.tradingMetrics.longestWinStreak}</div>
              </div>
              <div className="bg-bg1 rounded-lg p-4">
                <div className="text-sm text-textSecondary mb-2">Longest Lose Streak</div>
                <div className="text-lg font-semibold text-red-400">{user.tradingMetrics.longestLoseStreak}</div>
              </div>
            </div>
            <div className="mt-4">
              <div className="text-sm text-textSecondary mb-2">Favorite Markets</div>
              <div className="flex flex-wrap gap-2">
                {user.tradingMetrics.favoriteMarkets.map((market, index) => (
                  <span key={index} className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">
                    {market}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-400" />
              Badges ({user.badges?.length ?? 0})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {user.badges?.map((badge) => (
                <div key={badge.id} className="bg-bg1 rounded-lg p-4 border border-border">
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center text-white text-xl",
                      getBadgeRarityColor(badge.rarity)
                    )}>
                      {badge.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-text">{badge.name}</h4>
                        <span className={cn(
                          "px-2 py-1 rounded-full text-xs font-medium text-white",
                          getBadgeRarityColor(badge.rarity)
                        )}>
                          {badge.rarity}
                        </span>
                      </div>
                      <p className="text-sm text-textSecondary mb-2">{badge.description}</p>
                      <div className="flex items-center gap-2 text-xs text-textSecondary">
                        <span>{getCategoryIcon(badge.category)} {badge.category}</span>
                        {badge.earnedAt && (
                          <>
                            <span>•</span>
                            <span>Earned {formatDate(badge.earnedAt)}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Connections */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              Social Connections
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {user.socialConnections?.map((social, index) => (
                <div key={index} className="bg-bg1 rounded-lg p-4 border border-border">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center text-white",
                        social.verified ? "bg-green-500" : "bg-gray-500"
                      )}>
                        {social.platform === "twitter" && "𝕏"}
                        {social.platform === "discord" && "📱"}
                        {social.platform === "github" && "🐙"}
                        {social.platform === "telegram" && "📬"}
                        {social.platform === "website" && "🌐"}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-text capitalize">{social.platform}</span>
                          {social.verified && (
                            <span className="text-blue-400 text-sm">✓</span>
                          )}
                        </div>
                        <p className="text-sm text-textSecondary">{social.username}</p>
                        {social.followers && social.followers > 0 && (
                          <p className="text-xs text-textSecondary">{social.followers.toLocaleString()} followers</p>
                        )}
                      </div>
                    </div>

                    {social.url && (
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 hover:bg-surface rounded-lg transition-colors"
                      >
                        <ExternalLink className="w-4 h-4 text-textSecondary" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Timeline */}
          <div>
            <h3 className="text-xl font-semibold text-text mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400" />
              Recent Activity
            </h3>
            <div className="bg-bg1 rounded-lg p-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-sm text-text">Earned {user.badges?.[0]?.name ?? "a badge"}</span>
                  <span className="text-xs text-textSecondary ml-auto">
                    {user.badges?.[0]?.earnedAt ? formatRelativeTime(user.badges[0].earnedAt) : "Recently"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span className="text-sm text-text">Completed {user.tradingMetrics.totalTrades} trades</span>
                  <span className="text-xs text-textSecondary ml-auto">This month</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-sm text-text">Reached reputation level {user.reputation.level}</span>
                  <span className="text-xs text-textSecondary ml-auto">Recently</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};