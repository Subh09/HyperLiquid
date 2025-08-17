import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  walletAddress: string;
  hlUsername?: string;
  displayName?: string;
  email?: string;
  bio?: string;
  avatar?: string;
  socialLinks?: {
    twitter?: string;
    discord?: string;
    github?: string;
    telegram?: string;
    website?: string;
  };
  tradingPreferences?: {
    favoriteMarkets: string[];
    riskTolerance: 'low' | 'medium' | 'high';
    tradingStyle: 'scalping' | 'day-trading' | 'swing' | 'position';
  };
  verificationStatus: 'unverified' | 'pending' | 'verified';
  createdAt: Date;
  updatedAt: Date;
  lastLogin: Date;
}

const UserSchema = new Schema<IUser>({
  walletAddress: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  hlUsername: {
    type: String,
    trim: true,
    sparse: true // Allows multiple null values but enforces uniqueness for non-null values
  },
  displayName: {
    type: String,
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    sparse: true
  },
  bio: {
    type: String,
    maxlength: 500
  },
  avatar: {
    type: String,
    trim: true
  },
  socialLinks: {
    twitter: { type: String, trim: true },
    discord: { type: String, trim: true },
    github: { type: String, trim: true },
    telegram: { type: String, trim: true },
    website: { type: String, trim: true }
  },
  tradingPreferences: {
    favoriteMarkets: [{ type: String, trim: true }],
    riskTolerance: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    tradingStyle: {
      type: String,
      enum: ['scalping', 'day-trading', 'swing', 'position'],
      default: 'day-trading'
    }
  },
  verificationStatus: {
    type: String,
    enum: ['unverified', 'pending', 'verified'],
    default: 'unverified'
  }
}, {
  timestamps: true,
  versionKey: false
});

// Indexes for efficient queries
UserSchema.index({ walletAddress: 1 }, { unique: true });
UserSchema.index({ hlUsername: 1 }, { sparse: true });
UserSchema.index({ walletAddress: 1, hlUsername: 1 }, { sparse: true });

export const User = mongoose.model<IUser>('User', UserSchema);
