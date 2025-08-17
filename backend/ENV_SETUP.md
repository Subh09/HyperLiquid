# Environment Variables Setup

## Backend .env File

Create a `.env` file in the `HyperLiquid/backend/` directory with the following content:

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

## Frontend .env.local File

Create a `.env.local` file in the `HyperLiquid/frontend/` directory with the following content:

```bash
# Backend API URL
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000

# Hyperliquid API
NEXT_PUBLIC_HYPERLIQUID_API_URL=https://api.hyperliquid.xyz

# HL Names API
HLNAMES_API_BASE=https://api.hlnames.xyz/api
HLNAMES_API_KEY=your_hlnames_api_key_here

# Supabase Configuration
SUPABASE_URL=your_supabase_url_here
SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

## Required API Keys

### 1. HL Names API Key
- Get your API key from: https://hlnames.xyz/
- This is required for checking .hl name availability and claiming names

### 2. Supabase Configuration
- Create a Supabase project at: https://supabase.com/
- Get your project URL and anon key from the project settings
- This is used for fetching mainnet_names data

## MongoDB Setup

### Local MongoDB
```bash
# Install MongoDB locally
# Create database
mongosh
use hyperliquid
```

### MongoDB Atlas (Cloud)
- Create account at: https://www.mongodb.com/atlas
- Create a cluster and get your connection string
- Replace `MONGO_URI` with your Atlas connection string

## Security Notes

- Never commit `.env` files to version control
- Keep your API keys secure
- Use different API keys for development and production
- The `.env.example` files show the required variables without sensitive values
