import React from "react";
import { ReputationLevel, UserFromAPI } from "../types/types";
import { mockData } from "../data/mockData";

type Props = {
  onFilter: (filtered: UserFromAPI[]) => void;
  users: UserFromAPI[];
};

export const Filters: React.FC<Props> = ({ onFilter, users }) => {
  return (
    <div className="flex gap-4 flex-wrap justify-end my-2">
      <select
        aria-label="Filter by reputation level"
        className="form-control min-w-[150px] bg-surface border border-border rounded px-3 py-2"
        onChange={(e) => {
          const value = e.target.value;
          let filtered = users;
          if (value !== "all") {
            const [min, max] = value.split("-").map(Number);
            filtered = filtered.filter((u) => u.reputation.level >= min && u.reputation.level <= max);
          }
          onFilter(filtered);
        }}
        defaultValue="all"
      >
        <option value="all">All Levels</option>
        <option value="9-10">Mythic/Legend</option>
        <option value="7-8">Elite/Champion</option>
        <option value="5-6">Expert/Master</option>
        <option value="1-4">Novice-Skilled</option>
      </select>
      <select
        aria-label="Filter by badge rarity"
        className="form-control min-w-[150px] bg-surface border border-border rounded px-3 py-2"
        onChange={(e) => {
          const value = e.target.value;
          let filtered = users;
          if (value !== "all") {
            filtered = filtered.filter((u) =>
              u.badges.some((badge) => badge.rarity === value)
            );
          }
          onFilter(filtered);
        }}
        defaultValue="all"
      >
        <option value="all">All Badges</option>
        <option value="legendary">Legendary</option>
        <option value="epic">Epic</option>
        <option value="rare">Rare</option>
      </select>
    </div>
  );
};
