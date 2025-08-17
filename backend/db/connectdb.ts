import mongoose from "mongoose";

const connectDB = async (MONGO_URI: string): Promise<void> => {
  try {
    console.log('🔌 Connecting to MongoDB...');
    
    // Parse the URI to extract components safely
    const uriParts = MONGO_URI.split('/');
    const dbName = uriParts[uriParts.length - 1] || 'hyperliquid';
    
    console.log('📍 Database Name:', dbName);
    console.log('📍 URI (masked):', MONGO_URI.replace(/\/\/.*@/, '//***:***@'));
    
    // Connect with explicit database name and better options
    const connectionString = MONGO_URI.endsWith('/') 
      ? `${MONGO_URI}${dbName}` 
      : MONGO_URI;
    
    await mongoose.connect(connectionString, {
      // Connection options for better stability
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
      retryWrites: true,
      w: 'majority'
    });
    
    console.log("✅ Database Connected Successfully!");
    
    // Test the connection
    const db = mongoose.connection;
    console.log(`📊 Database: ${db.name}`);
    console.log(`🌐 Host: ${db.host}`);
    console.log(`🔢 Port: ${db.port}`);
    
  } catch (error: any) {
    console.error('❌ MongoDB Connection Error:', error.message);
    
    // Provide specific guidance based on error type
    if (error.message.includes('IP whitelist') || error.message.includes('not whitelisted')) {
      console.error('\n🔧 SOLUTION: Add your IP to MongoDB Atlas whitelist');
      console.error('📍 Go to: https://cloud.mongodb.com/');
      console.error('📍 Click "Network Access" → "Add IP Address"');
      console.error('📍 Click "Allow Access from Anywhere" for development');
      console.error('📍 Or add your specific IP address');
    } else if (error.message.includes('authentication')) {
      console.error('\n🔧 SOLUTION: Check your MongoDB username/password');
      console.error('📍 Verify credentials in your .env file');
    } else if (error.message.includes('ENOTFOUND')) {
      console.error('\n🔧 SOLUTION: Check your MongoDB URI format');
      console.error('📍 Verify the cluster name and domain');
    }
    
    throw error;
  }
};

export default connectDB;
