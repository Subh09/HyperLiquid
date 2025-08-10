import React from "react";
import { User } from "../types/types";
import { getReputationLevel, truncateAddress, formatNumber } from "../utils/utils";

type Props = {
  user: User;
  onClick: () => void;
};

export const UserCard: React.FC<Props> = ({ user, onClick }) => {
  const reputationLevel = getReputationLevel(user.reputation.score);
  const progressPercent =
    Math.min(
      100,
      ((user.reputation.score - reputationLevel.minScore) /
        (reputationLevel.maxScore - reputationLevel.minScore)) *
        100
    );

  return (
    <div
      tabIndex={0}
      onClick={onClick}
      className="user-card cursor-pointer bg-surface border border-card flex flex-col rounded-lg p-5 hover:shadow-xl hover:border-primary transition-all"
    >
      <div className="flex items-center gap-4 mb-4">
        <img
          src={user.avatar}
          alt={user.hlName}
          className="w-16 h-16 rounded-full border border-border"
        />
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-lg">{user.hlName}</span>
            {user.verified && (
              <span className="text-primary text-sm">✓</span>
            )}
          </div>
          <div className="font-mono text-sm text-textSecondary">
            {truncateAddress(user.address)}
          </div>
        </div>
      </div>
      <div>
        <div className="flex justify-between items-center mb-1">
          <span style={{ color: reputationLevel.color }} className="text-sm">
            Level {reputationLevel.level} • {reputationLevel.name}
          </span>
          <span className="text-sm text-textSecondary">
            {formatNumber(user.reputation.score)}
          </span>
        </div>
        <div className="w-full h-2 bg-secondary rounded-full mb-2">
          <div
            className="h-full rounded-full"
            style={{
              width: `${progressPercent}%`,
              background: reputationLevel.color,
            }}
          ></div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-2 text-center">
        <div>
          <div className="font-semibold">${formatNumber(user.reputation.tradingVolume)}</div>
          <div className="text-xs uppercase text-textSecondary">Volume</div>
        </div>
        <div>
          <div className="font-semibold">{user.reputation.transactionCount}</div>
          <div className="text-xs uppercase text-textSecondary">Trades</div>
        </div>
        <div>
          <div className="font-semibold">{user.reputation.communityRating.toFixed(1)}</div>
          <div className="text-xs uppercase text-textSecondary">Rating</div>
        </div>
        <div>
          <div className="font-semibold">{user.reputation.trustScore}</div>
          <div className="text-xs uppercase text-textSecondary">Trust</div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-2">
        {user.badges.slice(0, 3).map((badge) => (
          <div
            key={badge.id}
            className={`badge badge--${badge.rarity}`}
            title={badge.description}
          >
            <span>{badge.icon}</span>
            <span>{badge.name}</span>
          </div>
        ))}
        {user.badges.length > 3 && (
          <div className="badge badge--common">+{user.badges.length - 3}</div>
        )}
      </div>
      <div className="flex gap-2">
        {user.socialConnections.slice(0, 2).map((social) => (
          <a
            href={social.url || "#"}
            key={social.username}
            className="social-link px-2 py-1 rounded bg-secondary text-xs text-textSecondary"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            {social.platform === "Twitter" && "🐦"}
            {social.platform === "Discord" && "💬"}
            {social.platform === "Telegram" && "✈️"}
            {social.platform === "YouTube" && "📺"}
            {social.platform === "GitHub" && "🐙"}
            <span>{social.username}</span>
            {social.verified && (
              <span className="text-primary ml-1">✓</span>
            )}
          </a>
        ))}
      </div>
    </div>
  );
};
