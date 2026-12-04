import mongoose from 'mongoose';

let cachedPromise = null;

export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!cachedPromise) {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/stride_db';
    cachedPromise = mongoose
      .connect(mongoUri, {
        autoIndex: true,
        bufferCommands: false,
      })
      .then((conn) => {
        console.log(`[MongoDB] Connected successfully: ${conn.connection.host}/${conn.connection.name}`);
        return conn;
      })
      .catch((error) => {
        cachedPromise = null;
        console.error(`[MongoDB] Connection error: ${error.message}`);
        if (!process.env.VERCEL) {
          process.exit(1);
        }
        throw error;
      });
  }

  return cachedPromise;
};

