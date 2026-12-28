import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import taskRoutes from './routes/taskRoutes.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

/**
 * Creates and configures the Express app without starting the server.
 * Separating app.js from server.js makes testing and reading the app easier.
 */
export function createApp() {
  const app = express();

  // 1. Middleware that runs on every incoming request
  app.use(
    cors({
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
    })
  );
  app.use(express.json()); // Parses JSON request bodies into req.body

  // 2. Simple health check so you can verify the API is alive
  app.get('/api/health', (_req, res) => {
    const dbStateMap = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    };
    res.json({
      status: 'ok',
      database: dbStateMap[mongoose.connection.readyState] || 'unknown',
    });
  });

  // 3. Feature routes
  app.use('/api/tasks', taskRoutes);

  // 4. Error handling middleware MUST come after routes
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
