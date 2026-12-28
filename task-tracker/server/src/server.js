import 'dotenv/config';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';

const PORT = Number(process.env.PORT) || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

async function startServer() {
  try {
    await connectDB(MONGODB_URI);

    const app = createApp();
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
      console.log(`Health check:    http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    if (error.message.includes('ECONNREFUSED')) {
      console.error(
        'Tip: Make sure your local MongoDB service is running on 127.0.0.1:27017, or update MONGODB_URI in server/.env.'
      );
    }
    process.exit(1);
  }
}

startServer();
