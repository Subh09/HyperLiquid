"use client";

import React from 'react';
import { UserProfile } from '../services/authService';
import { User, Mail, Globe, Calendar, Clock, TrendingUp, Shield, Edit } from 'lucide-react';

interface UserProfileDisplayProps {
  profile: UserProfile;
  onEdit: () => void;
}

export function UserProfileDisplay({ profile, onEdit }: UserProfileDisplayProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getVerificationBadge = () => {
    switch (profile.verificationStatus) {
      case 'verified':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
            <Shield className="w-3 h-3" />
            Verified
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
            <Clock className="w-3 h-3" />
            Pending
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">
            <Shield className="w-3 h-3" />
            Unverified
          </span>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-surface rounded-lg border border-border p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-text mb-2">Your Profile</h2>
          <p className="text-textSecondary">
            Manage your Hyperliquid identity and preferences
          </p>
        </div>
        <button
          onClick={onEdit}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primaryHover text-white rounded-lg font-medium transition-colors"
        >
          <Edit className="w-4 h-4" />
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="bg-bg1 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-text mb-4 flex items-center gap-2">
              <User className="w-5 h-5" />
              Basic Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1">
                  HL Username
                </label>
                <p className="text-text font-medium">
                  {profile.hlUsername ? `@${profile.hlUsername}` : 'Not set'}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1">
                  Display Name
                </label>
                <p className="text-text font-medium">
                  {profile.displayName || 'Not set'}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1">
                  Email
                </label>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-textSecondary" />
                  <p className="text-text">
                    {profile.email || 'Not set'}
                  </p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1">
                  Verification Status
                </label>
                {getVerificationBadge()}
              </div>
            </div>
            
            {profile.bio && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-textSecondary mb-1">
                  Bio
                </label>
                <p className="text-text">{profile.bio}</p>
              </div>
            )}
          </div>

          {/* Social Links */}
          {profile.socialLinks && Object.values(profile.socialLinks).some(link => link) && (
            <div className="bg-bg1 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-text mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Social Links
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profile.socialLinks.twitter && (
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-1">
                      Twitter
                    </label>
                    <a
                      href={`https://twitter.com/${profile.socialLinks.twitter.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primaryHover transition-colors"
                    >
                      {profile.socialLinks.twitter}
                    </a>
                  </div>
                )}
                
                {profile.socialLinks.discord && (
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-1">
                      Discord
                    </label>
                    <p className="text-text">{profile.socialLinks.discord}</p>
                  </div>
                )}
                
                {profile.socialLinks.github && (
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-1">
                      GitHub
                    </label>
                    <a
                      href={`https://github.com/${profile.socialLinks.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primaryHover transition-colors"
                    >
                      {profile.socialLinks.github}
                    </a>
                  </div>
                )}
                
                {profile.socialLinks.telegram && (
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-1">
                      Telegram
                    </label>
                    <a
                      href={`https://t.me/${profile.socialLinks.telegram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primaryHover transition-colors"
                    >
                      {profile.socialLinks.telegram}
                    </a>
                  </div>
                )}
                
                {profile.socialLinks.website && (
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-1">
                      Website
                    </label>
                    <a
                      href={profile.socialLinks.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primaryHover transition-colors"
                    >
                      {profile.socialLinks.website}
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Trading Preferences */}
          {profile.tradingPreferences && (
            <div className="bg-bg1 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-text mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Trading Preferences
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-textSecondary mb-1">
                    Risk Tolerance
                  </label>
                  <p className="text-text capitalize">{profile.tradingPreferences.riskTolerance}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-textSecondary mb-1">
                    Trading Style
                  </label>
                  <p className="text-text capitalize">{profile.tradingPreferences.tradingStyle.replace('-', ' ')}</p>
                </div>
                
                {profile.tradingPreferences.favoriteMarkets.length > 0 && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-textSecondary mb-1">
                      Favorite Markets
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {profile.tradingPreferences.favoriteMarkets.map((market, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-full"
                        >
                          {market}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Wallet Info */}
          <div className="bg-bg1 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-text mb-4">Wallet Information</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1">
                  Address
                </label>
                <p className="font-mono text-sm text-text break-all">
                  {profile.walletAddress}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1">
                  Member Since
                </label>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-textSecondary" />
                  <p className="text-text">{formatDate(profile.createdAt)}</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-1">
                  Last Login
                </label>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-textSecondary" />
                  <p className="text-text">{formatDate(profile.lastLogin)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-bg1 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-text mb-4">Quick Stats</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-textSecondary">Profile Completion</span>
                <span className="text-sm font-medium text-text">
                  {Math.round(
                    ((profile.displayName ? 1 : 0) + 
                     (profile.hlUsername ? 1 : 0) + 
                     (profile.email ? 1 : 0) + 
                     (profile.bio ? 1 : 0)) / 4 * 100
                  )}%
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-textSecondary">Social Links</span>
                <span className="text-sm font-medium text-text">
                  {Object.values(profile.socialLinks || {}).filter(link => link).length}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-textSecondary">Trading Preferences</span>
                <span className="text-sm font-medium text-text">
                  {profile.tradingPreferences ? 'Set' : 'Not set'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
