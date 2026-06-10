"use client";

import React, { useState, useEffect, useCallback } from "react";
import { authService, UserProfile } from "../services/authService";
import { ProfileForm } from "./ProfileForm";
import {
  User,
  LogIn,
  Plus,
  Edit,
  Trash2,
  Globe,
  Mail,
  Loader2,
  AlertCircle,
} from "lucide-react";

interface PersonDetailsBoxProps {
  hlName: string;
  ownerAddress?: string;
}

type ViewState = "not_logged_in" | "loading" | "no_data" | "has_data" | "editing" | "adding" | "error";

export function PersonDetailsBox({ hlName, ownerAddress }: PersonDetailsBoxProps) {
  const [mounted, setMounted] = useState(false);
  const [viewState, setViewState] = useState<ViewState>("not_logged_in");
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [profileData, setProfileData] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const checkWalletAndFetchData = useCallback(async () => {
    if (typeof window === "undefined") return;

    const ethereum = (window as unknown as Record<string, unknown>).ethereum as
      | { selectedAddress?: string }
      | undefined;
    const address = ethereum?.selectedAddress ?? null;

    setWalletAddress(address);

    if (!address) {
      setViewState("not_logged_in");
      return;
    }

    setViewState("loading");
    try {
      const result = await authService.getProfileByHLName(hlName);
      if (result.exists && result.user) {
        setProfileData(result.user);
        setViewState("has_data");
      } else {
        setProfileData(null);
        setViewState("no_data");
      }
    } catch {
      setProfileData(null);
      setViewState("no_data");
    }
  }, [hlName]);

  useEffect(() => {
    if (!mounted) return;
    checkWalletAndFetchData();

    const ethereum = (window as unknown as Record<string, unknown>).ethereum as
      | { on?: (event: string, handler: (accounts: string[]) => void) => void; removeListener?: (event: string, handler: (accounts: string[]) => void) => void }
      | undefined;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length > 0) {
        setWalletAddress(accounts[0]);
        checkWalletAndFetchData();
      } else {
        setWalletAddress(null);
        setProfileData(null);
        setViewState("not_logged_in");
      }
    };

    ethereum?.on?.("accountsChanged", handleAccountsChanged);

    return () => {
      ethereum?.removeListener?.("accountsChanged", handleAccountsChanged);
    };
  }, [mounted, hlName, checkWalletAndFetchData]);

  const isOwner =
    walletAddress &&
    profileData?.walletAddress &&
    walletAddress.toLowerCase() === profileData.walletAddress.toLowerCase();

  const handleDelete = async () => {
    if (!walletAddress || !isOwner) return;
    setIsDeleting(true);
    setError(null);
    try {
      await authService.deleteProfile(walletAddress);
      setProfileData(null);
      setViewState("no_data");
      setShowDeleteConfirm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete profile");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleProfileUpdate = (profile: UserProfile) => {
    setProfileData(profile);
    setViewState("has_data");
  };

  const handleCancelEdit = () => {
    if (profileData) {
      setViewState("has_data");
    } else {
      setViewState("no_data");
    }
  };

  if (!mounted) return null;

  return (
    <div className="bg-surface border border-border rounded-xl p-6 max-w-2xl mx-auto mt-6">
      <h3 className="text-lg font-semibold text-text mb-4 flex items-center gap-2">
        <User className="w-5 h-5" />
        Person Details
      </h3>

      {viewState === "not_logged_in" && (
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <LogIn className="w-8 h-8 text-primary" />
          </div>
          <p className="text-textSecondary text-sm">
            Login to view details
          </p>
        </div>
      )}

      {viewState === "loading" && (
        <div className="text-center py-8">
          <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto mb-2" />
          <p className="text-textSecondary text-sm">Loading person details...</p>
        </div>
      )}

      {viewState === "error" && (
        <div className="text-center py-8">
          <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
          <p className="text-red-400 text-sm">{error || "Something went wrong"}</p>
          <button
            onClick={checkWalletAndFetchData}
            className="mt-3 px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm rounded-lg transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {viewState === "no_data" && (
        <div className="text-center py-8">
          <p className="text-textSecondary text-sm mb-4">No details added yet.</p>
          {(!ownerAddress || (walletAddress && ownerAddress.toLowerCase() === walletAddress.toLowerCase())) && (
            <button
              onClick={() => setViewState("adding")}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm font-medium rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Details
            </button>
          )}
        </div>
      )}

      {viewState === "adding" && walletAddress && (
        <ProfileForm
          walletAddress={walletAddress}
          initialProfile={{ hlUsername: hlName }}
          onProfileUpdate={handleProfileUpdate}
          onCancel={handleCancelEdit}
        />
      )}

      {viewState === "editing" && walletAddress && profileData && (
        <ProfileForm
          walletAddress={walletAddress}
          initialProfile={profileData}
          onProfileUpdate={handleProfileUpdate}
          onCancel={handleCancelEdit}
        />
      )}

      {viewState === "has_data" && profileData && (
        <div className="space-y-4">
          {/* Basic Info */}
          <div className="bg-bg1 rounded-lg p-4 space-y-3">
            {profileData.displayName && (
              <div>
                <span className="text-xs text-textSecondary font-medium">Display Name</span>
                <p className="text-text font-medium">{profileData.displayName}</p>
              </div>
            )}
            {profileData.hlUsername && (
              <div>
                <span className="text-xs text-textSecondary font-medium">HL Username</span>
                <p className="text-text font-medium">@{profileData.hlUsername}</p>
              </div>
            )}
            {profileData.bio && (
              <div>
                <span className="text-xs text-textSecondary font-medium">Bio</span>
                <p className="text-text text-sm">{profileData.bio}</p>
              </div>
            )}
            {profileData.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-textSecondary" />
                <span className="text-text text-sm">{profileData.email}</span>
              </div>
            )}
          </div>

          {/* Social Links */}
          {profileData.socialLinks &&
            Object.values(profileData.socialLinks).some((v) => v) && (
              <div className="bg-bg1 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-text mb-3 flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Social Links
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {profileData.socialLinks.twitter && (
                    <a
                      href={`https://twitter.com/${profileData.socialLinks.twitter}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primaryHover text-sm transition-colors"
                    >
                      Twitter: @{profileData.socialLinks.twitter}
                    </a>
                  )}
                  {profileData.socialLinks.discord && (
                    <span className="text-text text-sm">
                      Discord: {profileData.socialLinks.discord}
                    </span>
                  )}
                  {profileData.socialLinks.github && (
                    <a
                      href={`https://github.com/${profileData.socialLinks.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primaryHover text-sm transition-colors"
                    >
                      GitHub: {profileData.socialLinks.github}
                    </a>
                  )}
                  {profileData.socialLinks.telegram && (
                    <a
                      href={`https://t.me/${profileData.socialLinks.telegram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primaryHover text-sm transition-colors"
                    >
                      Telegram: @{profileData.socialLinks.telegram}
                    </a>
                  )}
                  {profileData.socialLinks.website && (
                    <a
                      href={profileData.socialLinks.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primaryHover text-sm transition-colors"
                    >
                      Website: {profileData.socialLinks.website}
                    </a>
                  )}
                </div>
              </div>
            )}

          {/* Owner actions */}
          {isOwner && (
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setViewState("editing")}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm font-medium rounded-lg transition-colors"
              >
                <Edit className="w-4 h-4" />
                Edit Details
              </button>
              {!showDeleteConfirm ? (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-medium rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                  >
                    {isDeleting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                    Confirm Delete
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-4 py-2 bg-bg1 hover:bg-border text-textSecondary text-sm font-medium rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-100 border border-red-300 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
