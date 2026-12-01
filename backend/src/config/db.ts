//connect to the database and mongoose
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

export async function connectToMongoDB(): Promise<void> {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error('MONGODB_URI is not defined');
    }

    try {
        await mongoose.connect(uri, { dbName: 'personalFinance' });
        console.log('You successfully connected to MongoDB')
        console.log('Connected database:', mongoose.connection.name);
    } catch (err) {
        console.error('MongoDB connection failed:', err);
        throw err;
    }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await mongoose.disconnect();
}