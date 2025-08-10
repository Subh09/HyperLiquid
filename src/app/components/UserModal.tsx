import React from "react";
import { User } from "../types/types";
import { getReputationLevel, formatNumber, formatDate, getTimeAgo } from "../utils/utils";

type Props = {
  user: User | null;
  onClose: () => void;
};
export const UserModal: React.FC<Props> = ({ user, onClose }) => {
  if (!user) return null;
  const level = getReputationLevel(user.reputation.score);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
      <div className="bg-surface rounded-lg border border-border shadow-2xl max-w-lg w-full max-h-[90vh] overflow-auto flex flex-col relative px-8 py-6">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-xl text-textSecondary hover:text-primary"
          aria-label="Close"
        >
          &times;
        </button>
        <h1 className="text-3xl text-blue-600">Test</h1>
        <div className="flex gap-5 items-center border-b border-border pb-6">
          <img src={user.avatar} alt={user.hlName} className="w-20 h-20 rounded-full border-2" />
          <div>
            <h3 className="flex items-center gap-2 text-xl font-semibold">
              {user.hlName}{" "}
              {user.verified && <span className="text-primary">✓</span>}
            </h3>
            <p className="font-mono text-sm text-textSecondary mb-2">{user.address}</p>
            <div className="flex gap-4 text-sm text-textSecondary">
              <span>Joined: {formatDate(user.joinDate)}</span>
              <span>Last seen: {getTimeAgo(user.lastActive)}</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-b border-border">
          <div className="text-center">
            <div style={{ color: level.color }} className="text-lg font-semibold">{`Level ${user.reputation.level}`}</div>
            <div className="text-sm text-textSecondary">{level.name}</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold">{formatNumber(user.reputation.score)}</div>
            <div className="text-sm text-textSecondary">Reputation</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold">${formatNumber(user.reputation.tradingVolume)}</div>
            <div className="text-sm text-textSecondary">Trading Volume</div>
          </div>
          <h1 className="text-3xl text-blue-600">Test</h1>
          <div className="text-center">
            <div className="text-lg font-semibold">{user.reputation.communityRating.toFixed(1)}/5</div>
            <div className="text-sm text-textSecondary">Community Rating</div>
          </div>
        </div>
        <div className="mt-6">
          <h4 className="font-bold mb-3">Achievement Badges</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {user.badges.map((badge) => (
              <div key={badge.id} className="flex gap-3 p-3 bg-surface border rounded">
                <span className="text-2xl">{badge.icon}</span>
                <div>
                  <div className={`font-semibold badge--${badge.rarity}`}>{badge.name}</div>
                  <div className="text-sm text-textSecondary">{badge.description}</div>
                </div>
              </div>
              
            ))}
          </div>
        </div>
        <h1 className="text-3xl text-blue-600">Test</h1>
        <div className="mt-6">
          <h4 className="font-bold mb-3">Social Connections</h4>
          <div className="flex gap-2 flex-wrap">
            {user.socialConnections.map((social) => (
              <a
                href={social.url || "#"}
                className="px-3 py-2 rounded bg-secondary text-xs text-textSecondary"
                target="_blank"
                key={social.username}
                rel="noopener noreferrer"
              >
                {social.platform === "Twitter" && "🐦"}
                {social.platform === "Discord" && "💬"}
                {social.platform === "Telegram" && "✈️"}
                {social.platform === "YouTube" && "📺"}
                {social.platform === "GitHub" && "🐙"}
                <h1 className="text-3xl text-blue-600">Test</h1>
                <span className="ml-1">
                  {social.platform}: {social.username}
                </span>
                {social.verified && <span className="ml-1 text-primary">✓</span>}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
