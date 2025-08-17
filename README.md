# HyperLiquid Identity Dashboard

A comprehensive user authentication and profile management system for the Hyperliquid ecosystem, featuring MetaMask integration and MongoDB database storage.

## 🚀 Features

### User Authentication
- **MetaMask Integration** - Secure wallet-based authentication
- **Automatic User Creation** - New users are automatically registered
- **Profile Management** - Complete user profile system with HL username support

### Profile System
- **Basic Information** - Display name, email, bio, avatar
- **Social Links** - Twitter, Discord, GitHub, Telegram, Website
- **Trading Preferences** - Risk tolerance, trading style, favorite markets
- **HL Username Management** - Set and manage .hl usernames

### Database Integration
- **MongoDB Storage** - Persistent user data storage
- **Wallet Address Matching** - Automatic wallet-to-profile linking
- **Username Validation** - HL username availability checking

## 🏗️ Architecture

### Backend (Node.js + Express + MongoDB)
- RESTful API endpoints for authentication and profile management
- MongoDB integration with Mongoose ODM
- User model with comprehensive profile fields
- Wallet address validation and verification

### Frontend (Next.js + TypeScript + Tailwind CSS)
- React-based user interface with TypeScript
- Tailwind CSS for modern, responsive design
- MetaMask wallet integration
- State management for authentication flow

## 📁 Project Structure

```
HyperLiquid/
├── backend/
│   ├── db/
│   │   └── connectdb.ts          # MongoDB connection
│   ├── models/
│   │   └── User.ts               # User data model
│   ├── routes/
│   │   └── auth.ts               # Authentication routes
│   ├── server.ts                 # Main server file
│   └── SETUP.md                  # Backend setup guide
├── frontend/
│   ├── src/app/
│   │   ├── components/
│   │   │   ├── AuthenticationFlow.tsx    # Main auth flow
│   │   │   ├── ProfileForm.tsx           # Profile editing
│   │   │   ├── UserProfileDisplay.tsx    # Profile viewing
│   │   │   └── WalletConnect.tsx         # MetaMask connection
│   │   ├── services/
│   │   │   └── authService.ts            # Authentication service
│   │   └── page.tsx                      # Main page
│   └── SETUP.md                          # Frontend setup guide
└── README.md                              # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- MetaMask browser extension

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd HyperLiquid/backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with your configuration (see `SETUP.md`)

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd HyperLiquid/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```

## 🔐 Authentication Flow

### New Users
1. User connects MetaMask wallet
2. System creates new user record in database
3. User fills out profile form (HL username, display name, etc.)
4. Profile is saved and user is redirected to dashboard

### Existing Users
1. User connects MetaMask wallet
2. System checks existing profile in database
3. If profile exists with HL username: Show profile view
4. If profile exists without HL username: Show profile form
5. User can edit profile or continue to dashboard

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - User login with wallet address
- `GET /api/auth/profile/:walletAddress` - Get user profile
- `POST /api/auth/profile` - Create or update user profile
- `GET /api/auth/check-wallet/:walletAddress` - Check wallet status
- `GET /api/auth/search-hl/:username` - Search for HL username

### Hyperliquid Names
- `GET /hlname/:domain` - Get HL name details

## 🎯 Key Features

### Wallet Integration
- Seamless MetaMask connection
- Automatic wallet address detection
- Secure authentication flow

### Profile Management
- Comprehensive user profiles
- HL username validation
- Social media integration
- Trading preferences

### Database Features
- Persistent user data storage
- Wallet address indexing
- Username uniqueness validation
- Profile completion tracking

## 🔧 Development

### Adding New Features
- Backend: Add new routes in `routes/` directory
- Frontend: Create new components in `components/` directory
- Database: Extend User model in `models/User.ts`

### Testing
- Backend: Test API endpoints with tools like Postman
- Frontend: Test UI components and authentication flow
- Database: Verify data persistence and validation

## 📚 Documentation

- `backend/SETUP.md` - Detailed backend setup instructions
- `frontend/SETUP.md` - Frontend setup and feature guide
- API documentation in route files

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For issues and questions:
1. Check the setup guides in each directory
2. Review the API documentation
3. Open an issue in the repository

## 🚀 Future Enhancements

- Email verification system
- Two-factor authentication
- Advanced trading analytics
- Community features
- Mobile app support
