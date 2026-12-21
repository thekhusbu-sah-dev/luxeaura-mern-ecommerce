import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let memoryServerInstance = null;

const connectDB = async () => {
  try {
    let mongoUri = process.env.MONGO_URI?.trim();

    if (!mongoUri && process.env.NODE_ENV !== 'production') {
      // Dynamic import so production builds with MongoDB Atlas don't require the devDependency
      const { MongoMemoryServer } = await import('mongodb-memory-server');
      const dbPath = path.resolve(__dirname, '..', 'data', 'db');
      fs.mkdirSync(dbPath, { recursive: true });

      memoryServerInstance = await MongoMemoryServer.create({
        instance: {
          dbPath,
          storageEngine: 'wiredTiger',
        },
      });
      mongoUri = memoryServerInstance.getUri('luxeaura_ecommerce');
      console.log(`Local persistent MongoDB started (storage: ${dbPath})`);
    }

    if (!mongoUri) {
      throw new Error('MONGO_URI environment variable is required in production.');
    }

    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return { isLocalFallback: Boolean(memoryServerInstance) };
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

export const disconnectDB = async () => {
  await mongoose.disconnect();
  if (memoryServerInstance) {
    await memoryServerInstance.stop();
    memoryServerInstance = null;
  }
};

export default connectDB;
