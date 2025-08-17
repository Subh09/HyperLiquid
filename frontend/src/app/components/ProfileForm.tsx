"use client";

import React, { useState, useEffect } from 'react';
import { UserProfile } from '../services/authService';
import { authService } from '../services/authService';
import { CheckCircle, AlertCircle, Loader2, User, Mail, Globe, MessageSquare, Target, TrendingUp } from 'lucide-react';

interface ProfileFormProps {
  walletAddress: string;
  initialProfile?: Partial<UserProfile>;
  onProfileUpdate: (profile: UserProfile) => void;
  onCancel: () => void;
}

export function ProfileForm({ walletAddress, initialProfile, onProfileUpdate, onCancel }: ProfileFormProps) {
  const [formData, setFormData] = useState({
    hlUsername: initialProfile?.hlUsername || '',
    displayName: initialProfile?.displayName || '',
    email: initialProfile?.email || '',
    bio: initialProfile?.bio || '',
    avatar: initialProfile?.avatar || '',
    socialLinks: {
      twitter: initialProfile?.socialLinks?.twitter || '',
      discord: initialProfile?.socialLinks?.discord || '',
      github: initialProfile?.socialLinks?.github || '',
      telegram: initialProfile?.socialLinks?.telegram || '',
      website: initialProfile?.socialLinks?.website || ''
    },
    tradingPreferences: {
      favoriteMarkets: initialProfile?.tradingPreferences?.favoriteMarkets || [],
      riskTolerance: initialProfile?.tradingPreferences?.riskTolerance || 'medium' as const,
      tradingStyle: initialProfile?.tradingPreferences?.tradingStyle || 'day-trading' as const
    }
  });

  const [hlUsernameStatus, setHlUsernameStatus] = useState<'idle' | 'checking' | 'available' | 'taken' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Check HL username availability when it changes
  useEffect(() => {
    const checkUsername = async () => {
      if (!formData.hlUsername.trim()) {
        setHlUsernameStatus('idle');
        return;
      }

      if (formData.hlUsername === initialProfile?.hlUsername) {
        setHlUsernameStatus('available');
        return;
      }

      setHlUsernameStatus('checking');
      try {
        const result = await authService.searchHLUsername(formData.hlUsername.trim());
        setHlUsernameStatus(result.exists ? 'taken' : 'available');
      } catch (error) {
        setHlUsernameStatus('error');
      }
    };

    const timeoutId = setTimeout(checkUsername, 500);
    return () => clearTimeout(timeoutId);
  }, [formData.hlUsername, initialProfile?.hlUsername]);

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSocialLinkChange = (platform: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [platform]: value
      }
    }));
  };

  const handleTradingPreferenceChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      tradingPreferences: {
        ...prev.tradingPreferences,
        [field]: value
      }
    }));
  };

  const handleMarketInput = (value: string) => {
    const markets = value.split(',').map(m => m.trim()).filter(m => m);
    handleTradingPreferenceChange('favoriteMarkets', markets);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (hlUsernameStatus === 'taken') {
      setError('HL username is already taken. Please choose another one.');
      return;
    }

    if (hlUsernameStatus === 'checking') {
      setError('Please wait while we check username availability.');
      return;
    }

    setIsSubmitting(true);

    try {
      const updatedProfile = await authService.updateProfile({
        walletAddress,
        ...formData
      });

      setSuccess(true);
      onProfileUpdate(updatedProfile);
      
      // Auto-hide success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to update profile');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getUsernameStatusIcon = () => {
    switch (hlUsernameStatus) {
      case 'available':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'taken':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'checking':
        return <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getUsernameStatusText = () => {
    switch (hlUsernameStatus) {
      case 'available':
        return 'Username available';
      case 'taken':
        return 'Username taken';
      case 'checking':
        return 'Checking availability...';
      case 'error':
        return 'Error checking username';
      default:
        return '';
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-surface rounded-lg border border-border p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text mb-2">Complete Your Profile</h2>
        <p className="text-textSecondary">
          Set up your Hyperliquid identity and trading preferences
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded-lg text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-green-100 border border-green-300 rounded-lg text-green-700 flex items-center gap-2">
          <CheckCircle className="w-4 h-4" />
          Profile updated successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text flex items-center gap-2">
            <User className="w-5 h-5" />
            Basic Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                HL Username *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.hlUsername}
                  onChange={(e) => handleInputChange('hlUsername', e.target.value)}
                  className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="yourname.hl"
                  required
                />
                {hlUsernameStatus !== 'idle' && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                    {getUsernameStatusIcon()}
                    <span className="text-xs text-textSecondary">
                      {getUsernameStatusText()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Display Name
              </label>
              <input
                type="text"
                value={formData.displayName}
                onChange={(e) => handleInputChange('displayName', e.target.value)}
                className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Your display name"
                maxLength={100}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Bio
            </label>
            <textarea
              value={formData.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="Tell us about yourself..."
              rows={3}
              maxLength={500}
            />
            <div className="text-xs text-textSecondary mt-1">
              {formData.bio.length}/500 characters
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Social Links
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Twitter
              </label>
              <input
                type="text"
                value={formData.socialLinks.twitter}
                onChange={(e) => handleSocialLinkChange('twitter', e.target.value)}
                className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="@username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Discord
              </label>
              <input
                type="text"
                value={formData.socialLinks.discord}
                onChange={(e) => handleSocialLinkChange('discord', e.target.value)}
                className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="username#1234"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                GitHub
              </label>
              <input
                type="text"
                value={formData.socialLinks.github}
                onChange={(e) => handleSocialLinkChange('github', e.target.value)}
                className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Telegram
              </label>
              <input
                type="text"
                value={formData.socialLinks.telegram}
                onChange={(e) => handleSocialLinkChange('telegram', e.target.value)}
                className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="@username"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Website
            </label>
            <input
              type="url"
              value={formData.socialLinks.website}
              onChange={(e) => handleSocialLinkChange('website', e.target.value)}
              className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="https://yourwebsite.com"
            />
          </div>
        </div>

        {/* Trading Preferences */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Trading Preferences
          </h3>
          
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Favorite Markets
            </label>
            <input
              type="text"
              value={formData.tradingPreferences.favoriteMarkets.join(', ')}
              onChange={(e) => handleMarketInput(e.target.value)}
              className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="BTC, ETH, SOL (comma separated)"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="riskTolerance" className="block text-sm font-medium text-text mb-2">
                Risk Tolerance
              </label>
              <select
                id="riskTolerance"
                value={formData.tradingPreferences.riskTolerance}
                onChange={(e) => handleTradingPreferenceChange('riskTolerance', e.target.value)}
                className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label htmlFor="tradingStyle" className="block text-sm font-medium text-text mb-2">
                Trading Style
              </label>
              <select
                id="tradingStyle"
                value={formData.tradingPreferences.tradingStyle}
                onChange={(e) => handleTradingPreferenceChange('tradingStyle', e.target.value)}
                className="w-full px-3 py-2 bg-bg1 border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="scalping">Scalping</option>
                <option value="day-trading">Day Trading</option>
                <option value="swing">Swing Trading</option>
                <option value="position">Position Trading</option>
              </select>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex gap-4 pt-4 border-t border-border">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border border-border rounded-lg text-text hover:bg-bg1 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting || hlUsernameStatus === 'taken' || hlUsernameStatus === 'checking'}
            className="flex-1 px-6 py-2 bg-primary hover:bg-primaryHover text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Updating...
              </>
            ) : (
              'Update Profile'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
