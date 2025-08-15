import React from "react";
import { User } from "../types/types";
import { cn } from "../utils/cn";

interface UserCardProps {
  user: User;
  onClick: () => void;
}

export function UserCard({ user, onClick }: UserCardProps) {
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric",
      year: "numeric"
    });
  };

  return (
    <div 
      className="bg-surface border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 cursor-pointer group"
      onClick={onClick}
    >
      {/* Header with rank and online status */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          {user.rank && (
            <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-primary to-primaryHover rounded-full text-white text-sm font-bold">
              #{user.rank}
            </div>
          )}
          <div className="flex items-center gap-2">
            <div className={cn(
              "w-3 h-3 rounded-full",
              user.isOnline ? "bg-green-400 animate-pulse" : "bg-gray-400"
            )} />
            <span className="text-xs text-textSecondary">
              {user.isOnline ? "Online" : "Offline"}
            </span>
          </div>
        </div>
        {user.verified && (
          <div className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full text-xs font-medium">
            ✓ Verified
          </div>
        )}
      </div>

      {/* Avatar and HL Name */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-primaryHover rounded-full flex items-center justify-center text-white text-2xl font-bold">
          {user.avatar ? (
            <img src={user.avatar} alt={user.hlName} className="w-full h-full rounded-full object-cover" />
          ) : (
            user.hlName.charAt(0).toUpperCase()
          )}
        </div>
        <div>
          <h3 className="text-xl font-bold text-text group-hover:text-primary transition-colors">
            {user.hlName}
          </h3>
          <p className="text-sm text-textSecondary font-mono">
            {user.address.slice(0, 6)}...{user.address.slice(-4)}
          </p>
        </div>
      </div>

      {/* Reputation Score */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-textSecondary">Reputation</span>
          <span className={cn("text-lg font-bold", getReputationColor(user.reputation.score))}>
            {user.reputation.score.toLocaleString()}
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary to-primaryHover h-2 rounded-full transition-all duration-300"
            style={{ width: `${Math.min((user.reputation.score / 10000) * 100, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-textSecondary mt-1">
          <span>Level {user.reputation.level}</span>
          <span>{user.reputation.daysActive} days</span>
        </div>
      </div>

      {/* Trading Metrics Preview */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-bg1 rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-text">{user.tradingMetrics.totalVolume}</div>
          <div className="text-xs text-textSecondary">Volume</div>
        </div>
        <div className="bg-bg1 rounded-lg p-3 text-center">
          <div className={cn(
            "text-lg font-bold",
            user.tradingMetrics.pnl.startsWith("+") ? "text-green-400" : "text-red-400"
          )}>
            {user.tradingMetrics.pnl}
          </div>
          <div className="text-xs text-textSecondary">PnL</div>
        </div>
      </div>

      {/* Badges Preview */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm text-textSecondary">Badges ({user.badges.length})</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {user.badges.slice(0, 3).map((badge) => (
            <div
              key={badge.id}
              className={cn(
                "px-2 py-1 rounded-full text-xs font-medium text-white",
                getBadgeRarityColor(badge.rarity)
              )}
              title={`${badge.name}: ${badge.description}`}
            >
              {badge.icon} {badge.name}
            </div>
          ))}
          {user.badges.length > 3 && (
            <div className="px-2 py-1 bg-gray-600 rounded-full text-xs text-white">
              +{user.badges.length - 3}
            </div>
          )}
        </div>
      </div>

      {/* Social Connections */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm text-textSecondary">Social</span>
        </div>
        <div className="flex gap-2">
          {user.socialConnections.slice(0, 3).map((social, index) => (
            <div
              key={index}
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-white text-sm",
                social.verified ? "bg-green-500" : "bg-gray-500"
              )}
              title={`${social.platform}: ${social.username}${social.verified ? ' (Verified)' : ''}`}
            >
              {social.platform === "twitter" && "𝕏"}
              {social.platform === "discord" && "📱"}
              {social.platform === "github" && "🐙"}
              {social.platform === "telegram" && "📬"}
              {social.platform === "website" && "🌐"}
            </div>
          ))}
          {user.socialConnections.length > 3 && (
            <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">
              +{user.socialConnections.length - 3}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center text-xs text-textSecondary">
        <span>Joined {formatDate(user.joinDate)}</span>
        <span>Last active {formatDate(user.lastActive)}</span>
      </div>
    </div>
  );
}
