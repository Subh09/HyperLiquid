import React, { useState } from "react";
import { UserFromAPI } from "../types/types";
import { cn } from "../utils/cn";
import { ChevronDown, ExternalLink, Info } from "lucide-react";
import Link from "next/link";


interface UserCardProps {
  user: UserFromAPI;
  onClick: () => void;
}

export function UserCard({ user, onClick }: UserCardProps) {
  const [expandedSections, setExpandedSections] = useState({
    linkedAddresses: false,
    textRecords: false
  });

  const toggleSection = (section: 'linkedAddresses' | 'textRecords') => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const formatExpiration = (expiration: string) => {
    const expDate = new Date(parseInt(expiration));
    return expDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  };

  const getStatusColor = (isOnboarded: boolean) => {
    return isOnboarded ? "text-green-400" : "text-orange-400";
  };

  const getStatusText = (isOnboarded: boolean) => {
    return isOnboarded ? "Active" : "Registered";
  };

  return (
    <div className="bg-surface border border-border rounded-xl p-6 max-w-2xl mx-auto">
      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="relative">
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary">
            🔍
          </div>
          <input
            type="text"
            placeholder="Search Name"
            className="w-full pl-12 pr-12 py-3 bg-bg1 border border-border rounded-lg text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            readOnly
            value={user.hlName}
          />
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-textSecondary">
            /
          </div>
        </div>
      </div>
      
      {/* Main Name Card */}
      <div className="bg-bg1 border border-border rounded-lg p-6 mb-6">
        {/* Name and Status Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">•</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-text">{user.hlName}</h2>
              <div className="text-sm text-textSecondary">Status</div>
            </div>
          </div>
          <div className="text-right">
            <div className={cn("text-lg font-semibold", getStatusColor(user.isOnboarded))}>
              {getStatusText(user.isOnboarded)}
            </div>
          </div>
        </div>

        {/* Owned By Row */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-textSecondary">Owned By</div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-mono text-text">
              {user.address.slice(0, 6)}...{user.address.slice(-4)}
            </span>
            <a
              href={`https://etherscan.io/address/${user.address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primaryHover transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Name Details Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text">Name Details</h3>

          {/* Expiration */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-textSecondary">Expiration</span>
            <span className="text-sm font-medium text-text">
              {user.expiration ? formatExpiration(user.expiration) : "N/A"}
            </span>
          </div>
    <div className="text-red-500">If this is red, Tailwind works 🎉</div>

          {/* Registration Note */}
          <div className="text-sm text-textSecondary bg-bg1 border border-border rounded-lg p-3">
            {user.isOnboarded
              ? "This name is active and fully onboarded to the Hyperliquid ecosystem."
              : "Someone else registered this name. You can register it if they don't renew it."
            }
          </div>

          {/* Resolved Address */}
          <div className="space-y-2">
            <span className="text-sm text-textSecondary">Resolved Address</span>
            <div className="bg-bg1 border border-teal-400/30 rounded-lg p-3">
              <span className="text-sm font-mono text-text break-all">
                {user.address}
              </span>
            </div>
          </div>

          {/* Controller Address */}
          <div className="space-y-2">
            <span className="text-sm text-textSecondary">Controller Address</span>
            <div className="bg-bg1 border border-teal-400/30 rounded-lg p-3">
              <span className="text-sm font-mono text-text break-all">
                {user.controller || user.address}
              </span>
            </div>
          </div>
        </div>
      </div>

  {/* Redirect Button */}

            <Link href="/form">
  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
    Add Your Data
  </button>
</Link>


      {/* Expandable Sections */}
      <div className="space-y-4">
        {/* Linked Addresses Section */}
        <div className="bg-bg1 border border-border rounded-lg">
          <button
            onClick={() => toggleSection('linkedAddresses')}
            className="w-full flex items-center justify-between p-4 text-left hover:bg-surface transition-colors"
          >
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-textSecondary" />
              <span className="font-medium text-text">Linked Addresses</span>
            </div>
            <ChevronDown
              className={cn(
                "w-4 h-4 text-textSecondary transition-transform",
                expandedSections.linkedAddresses && "rotate-180"
              )}
            />
          </button>
          {expandedSections.linkedAddresses && (
            <div className="px-4 pb-4 border-t border-border">
              <div className="pt-4 text-sm text-textSecondary">
                {user.addresses ? (
                  <div className="space-y-2">
                    <div className="bg-surface border border-border rounded-lg p-3">
                      <span className="font-mono text-text break-all">{user.addresses}</span>
                    </div>
                  </div>
                ) : (
                  <span>No linked addresses found</span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Text Records Section */}
        <div className="bg-bg1 border border-border rounded-lg">
          <button
            onClick={() => toggleSection('textRecords')}
            className="w-full flex items-center justify-between p-4 text-left hover:bg-surface transition-colors"
          >
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-textSecondary" />
              <span className="font-medium text-text">Text Records</span>
            </div>
            <ChevronDown
              className={cn(
                "w-4 h-4 text-textSecondary transition-transform",
                expandedSections.textRecords && "rotate-180"
              )}
            />
          </button>
          {expandedSections.textRecords && (
            <div className="px-4 pb-4 border-t border-border">
              <div className="pt-4 text-sm text-textSecondary">
                <span>No text records found</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
