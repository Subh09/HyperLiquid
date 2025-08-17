# Backend Setup Guide

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```bash
# Server Configuration
APP_PORT=8000

# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/hyperliquid

# Hyperliquid API
HLNAMES_API_KEY=your_hlnames_api_key_here

# Supabase Configuration
SUPABASE_URL=your_supabase_url_here
SUPABASE_KEY=your_supabase_key_here
```

## MongoDB Setup

1. Install MongoDB locally or use MongoDB Atlas
2. Create a database named `hyperliquid`
3. The application will automatically create the necessary collections

## Installation

```bash
npm install
```

## Running the Backend

```bash
npm run dev
```

The server will start on http://localhost:8000

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login with wallet address
- `GET /api/auth/profile/:walletAddress` - Get user profile
- `POST /api/auth/profile` - Create or update user profile
- `GET /api/auth/check-wallet/:walletAddress` - Check wallet status
- `GET /api/auth/search-hl/:username` - Search for HL username

### Hyperliquid Names
- `GET /hlname/:domain` - Get HL name details
