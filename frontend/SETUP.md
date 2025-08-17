# Frontend Setup Guide

## Features

The frontend now includes a complete user authentication system with MetaMask integration:

### User Authentication Flow
1. **MetaMask Connection** - Users connect their MetaMask wallet
2. **Wallet Verification** - System checks if the wallet exists in the database
3. **Profile Management** - Users can create or update their profiles
4. **HL Username Management** - Users can set and manage their .hl usernames

### Profile Features
- Basic information (display name, email, bio)
- Social media links (Twitter, Discord, GitHub, Telegram, Website)
- Trading preferences (risk tolerance, trading style, favorite markets)
- Profile completion tracking

## Installation

```bash
npm install
```

## Running the Frontend

```bash
npm run dev
```

The application will start on http://localhost:3000

## Authentication Flow

### New Users
1. Connect MetaMask wallet
2. System creates new user record
3. User fills out profile form
4. Profile is saved to database
5. User is redirected to main dashboard

### Existing Users
1. Connect MetaMask wallet
2. System checks existing profile
3. If profile exists with HL username: Show profile view
4. If profile exists without HL username: Show profile form
5. User can edit profile or continue to dashboard

## Components

- `AuthenticationFlow` - Main authentication component
- `ProfileForm` - Profile creation/editing form
- `UserProfileDisplay` - Profile viewing component
- `WalletConnect` - MetaMask connection component (existing)

## Backend Integration

The frontend communicates with the backend API endpoints:
- Authentication endpoints (`/api/auth/*`)
- Profile management endpoints
- HL name search and verification

## Environment Setup

Make sure the backend is running on http://localhost:8000 before using the frontend.
