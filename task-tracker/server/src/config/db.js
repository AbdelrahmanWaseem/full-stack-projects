import mongoose from 'mongoose';

/**
 * Connects to MongoDB using Mongoose.
 * Keeping this in its own file keeps server.js clean and focused on startup.
 */
export async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Copy server/.env.example to server/.env.');
  }

  await mongoose.connect(uri);
  console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
}
