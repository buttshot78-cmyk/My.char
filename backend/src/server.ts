import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './db';
import { errorHandler } from './middleware/errorHandler';

// Routes
import characterRoutes from './routes/characters';
import chatRoutes from './routes/chats';
import memoryRoutes from './routes/memories';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['*'],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Connect to database
const initializeApp = async () => {
  try {
    await connectDB();

    // Health check
    app.get('/health', (req, res) => {
      res.json({ status: 'ok', message: 'My.char backend is running' });
    });

    // Routes
    app.use('/api/characters', characterRoutes);
    app.use('/api/chats', chatRoutes);
    app.use('/api/memories', memoryRoutes);

    // 404 handler
    app.use((req, res) => {
      res.status(404).json({ error: 'Route not found' });
    });

    // Error handler
    app.use(errorHandler);

    // Start server
    if (process.env.NODE_ENV !== 'test') {
      app.listen(PORT, () => {
        console.log(`🚀 My.char backend running on http://localhost:${PORT}`);
        console.log(`📱 Ready for mobile app (React Native)`);
        console.log(`🗄️  MongoDB connected`);
      });
    }
  } catch (error) {
    console.error('Failed to initialize app:', error);
    process.exit(1);
  }
};

initializeApp();

export default app;
