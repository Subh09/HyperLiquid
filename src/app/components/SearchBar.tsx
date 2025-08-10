import React, { useState } from "react";
import { User } from "../types/types";

type Props = {
  users: User[];
  onSearch: (results: User[]) => void;
  onUserSelect: (user: User) => void;
};

export const SearchBar: React.FC<Props> = ({ users, onSearch, onUserSelect }) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<User[]>([]);
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    if (!value) {
      setSuggestions([]);
      onSearch(users);
      return;
    }
    const filtered = users.filter(
      (u) =>
        u.hlName.toLowerCase().includes(value.toLowerCase()) ||
        u.address.toLowerCase().includes(value.toLowerCase())
    );
    setSuggestions(filtered.slice(0, 5));
    onSearch(filtered);
  };
      <h1 className="text-3xl text-blue-600">Test</h1>
  return (
    
    <div className="relative max-w-md mx-auto">
      <div className="flex">
        <input
          className="w-full py-3 px-4 rounded-full border-2 border-border focus:border-primary focus:ring focus:ring-primary/40 bg-surface text-lg"
          placeholder="Search .hl usernames..."
          value={query}
          onChange={handleInput}
        />
        <button
          className="ml-2 bg-primary rounded-full w-10 h-10 flex items-center justify-center text-white"
          onClick={() => {
            onSearch(
              users.filter(
                (u) =>
                  u.hlName.toLowerCase().includes(query.toLowerCase()) ||
                  u.address.toLowerCase().includes(query.toLowerCase())
              )
            );
            setSuggestions([]);
          }}
        >
          🔍
        </button>
      </div>
      {suggestions.length > 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-surface border border-border rounded-lg shadow-lg z-10">
          {suggestions.map((user) => (
            <div
              key={user.hlName}
              className="flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-secondary"
              onClick={() => {
                onUserSelect(user);
                setSuggestions([]);
              }}
            >
              <img src={user.avatar} alt={user.hlName} className="w-8 h-8 rounded-full" />
              <div>
                <div className="font-medium">{user.hlName}</div>
                <div className="text-sm text-textSecondary">
                  Level {user.reputation.level}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
