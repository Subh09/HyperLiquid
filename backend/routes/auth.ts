import express from 'express';
import { User } from '../models/User';

const router = express.Router();

// Middleware to validate wallet address
const validateWalletAddress = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const { walletAddress } = req.body;
  
  if (!walletAddress || typeof walletAddress !== 'string') {
    return res.status(400).json({ error: 'Wallet address is required' });
  }
  
  // Basic Ethereum address validation
  if (!/^0x[a-fA-F0-9]{40}$/.test(walletAddress)) {
    return res.status(400).json({ error: 'Invalid wallet address format' });
  }
  
  next();
};

// POST /api/auth/login - User login with MetaMask
router.post('/login', validateWalletAddress, async (req, res) => {
  try {
    const { walletAddress } = req.body;
    console.log('🔐 Login attempt for wallet:', walletAddress);
    
    // Check if user exists
    let user = await User.findOne({ walletAddress: walletAddress.toLowerCase() });
    console.log('👤 User found:', !!user);
    
    if (!user) {
      // Create new user if doesn't exist
      console.log('🆕 Creating new user...');
      user = new User({
        walletAddress: walletAddress.toLowerCase(),
        lastLogin: new Date()
      });
      await user.save();
      console.log('✅ New user created successfully');
    } else {
      // Update last login
      console.log('🔄 Updating existing user...');
      user.lastLogin = new Date();
      await user.save();
      console.log('✅ User updated successfully');
    }
    
    const response = {
      success: true,
      user: {
        id: user._id,
        walletAddress: user.walletAddress,
        hlUsername: user.hlUsername,
        displayName: user.displayName,
        verificationStatus: user.verificationStatus,
        hasProfile: !!user.displayName || !!user.hlUsername
      }
    };
    
    console.log('🎉 Login successful, sending response');
    res.json(response);
  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /api/auth/profile/:walletAddress - Get user profile
router.get('/profile/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    
    const user = await User.findOne({ 
      walletAddress: walletAddress.toLowerCase() 
    });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({
      success: true,
      user: {
        id: user._id,
        walletAddress: user.walletAddress,
        hlUsername: user.hlUsername,
        displayName: user.displayName,
        email: user.email,
        bio: user.bio,
        avatar: user.avatar,
        socialLinks: user.socialLinks,
        tradingPreferences: user.tradingPreferences,
        verificationStatus: user.verificationStatus,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin
      }
    });
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/auth/profile - Create or update user profile
router.post('/profile', validateWalletAddress, async (req, res) => {
  try {
    const { 
      walletAddress, 
      hlUsername, 
      displayName, 
      email, 
      bio, 
      avatar,
      socialLinks,
      tradingPreferences 
    } = req.body;
    
    // Check if user exists
    let user = await User.findOne({ walletAddress: walletAddress.toLowerCase() });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found. Please login first.' });
    }
    
    // Update user profile
    const updateData: any = {};
    
    if (hlUsername !== undefined) updateData.hlUsername = hlUsername;
    if (displayName !== undefined) updateData.displayName = displayName;
    if (email !== undefined) updateData.email = email;
    if (bio !== undefined) updateData.bio = bio;
    if (avatar !== undefined) updateData.avatar = avatar;
    if (socialLinks !== undefined) updateData.socialLinks = socialLinks;
    if (tradingPreferences !== undefined) updateData.tradingPreferences = tradingPreferences;
    
    // Check if HL username is already taken by another user
    if (hlUsername && hlUsername !== user.hlUsername) {
      const existingUser = await User.findOne({ 
        hlUsername, 
        walletAddress: { $ne: walletAddress.toLowerCase() } 
      });
      
      if (existingUser) {
        return res.status(400).json({ error: 'HL username is already taken' });
      }
    }
    
    const updatedUser = await User.findOneAndUpdate(
      { walletAddress: walletAddress.toLowerCase() },
      updateData,
      { new: true, runValidators: true }
    );
    
    res.json({
      success: true,
      user: {
        id: updatedUser!._id,
        walletAddress: updatedUser!.walletAddress,
        hlUsername: updatedUser!.hlUsername,
        displayName: updatedUser!.displayName,
        email: updatedUser!.email,
        bio: updatedUser!.bio,
        avatar: updatedUser!.avatar,
        socialLinks: updatedUser!.socialLinks,
        tradingPreferences: updatedUser!.tradingPreferences,
        verificationStatus: updatedUser!.verificationStatus,
        createdAt: updatedUser!.createdAt,
        lastLogin: updatedUser!.lastLogin
      }
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/auth/check-wallet/:walletAddress - Check wallet status and matching
router.get('/check-wallet/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    
    // Check if user exists in our database
    const user = await User.findOne({ 
      walletAddress: walletAddress.toLowerCase() 
    });
    
    if (!user) {
      return res.json({
        exists: false,
        message: 'No user data found',
        action: 'create_profile'
      });
    }
    
    // Check if user has HL username
    if (user.hlUsername) {
      return res.json({
        exists: true,
        hasHLName: true,
        user: {
          id: user._id,
          walletAddress: user.walletAddress,
          hlUsername: user.hlUsername,
          displayName: user.displayName,
          verificationStatus: user.verificationStatus
        },
        action: 'update_profile'
      });
    } else {
      return res.json({
        exists: true,
        hasHLName: false,
        user: {
          id: user._id,
          walletAddress: user.walletAddress,
          displayName: user.displayName,
          verificationStatus: user.verificationStatus
        },
        action: 'add_hl_name'
      });
    }
  } catch (error) {
    console.error('Wallet check error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/auth/profile-by-hl/:hlUsername - Get full profile by .hl username
router.get('/profile-by-hl/:hlUsername', async (req, res) => {
  try {
    const { hlUsername } = req.params;

    const user = await User.findOne({ hlUsername });

    if (!user) {
      return res.json({ exists: false, message: 'No profile data found for this .hl username' });
    }

    res.json({
      exists: true,
      user: {
        id: user._id,
        walletAddress: user.walletAddress,
        hlUsername: user.hlUsername,
        displayName: user.displayName,
        email: user.email,
        bio: user.bio,
        avatar: user.avatar,
        socialLinks: user.socialLinks,
        tradingPreferences: user.tradingPreferences,
        verificationStatus: user.verificationStatus,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin
      }
    });
  } catch (error) {
    console.error('Profile by HL username error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/auth/profile/:walletAddress - Delete user profile data
// Requires callerAddress in request body to verify the caller owns the wallet
router.delete('/profile/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const { callerAddress } = req.body;

    if (!walletAddress || !/^0x[a-fA-F0-9]{40}$/.test(walletAddress)) {
      return res.status(400).json({ error: 'Invalid wallet address format' });
    }

    if (!callerAddress || callerAddress.toLowerCase() !== walletAddress.toLowerCase()) {
      return res.status(403).json({ error: 'Unauthorized: caller does not own this profile' });
    }

    const user = await User.findOne({ walletAddress: walletAddress.toLowerCase() });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    await User.findOneAndDelete({ walletAddress: walletAddress.toLowerCase() });

    res.json({ success: true, message: 'Profile deleted successfully' });
  } catch (error) {
    console.error('Profile delete error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/auth/search-hl/:username - Search for HL username
router.get('/search-hl/:username', async (req, res) => {
  try {
    const { username } = req.params;
    
    const user = await User.findOne({ hlUsername: username });
    
    if (user) {
      return res.json({
        exists: true,
        user: {
          id: user._id,
          walletAddress: user.walletAddress,
          hlUsername: user.hlUsername,
          displayName: user.displayName,
          verificationStatus: user.verificationStatus
        }
      });
    } else {
      return res.json({
        exists: false,
        message: 'HL username not found'
      });
    }
  } catch (error) {
    console.error('HL username search error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
