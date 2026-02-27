import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import clientRoute from './src/routes/clientRoutes';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000; // Platform requirement: Port 3000 is the only accessible port

// Middleware
app.use(cors());
app.use(express.json());

app.use('/api/clients', clientRoute);

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI;
if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch((err) => console.error('MongoDB connection error:', err));
} else {
  console.warn('MONGODB_URI not found in environment variables. Database connection skipped.');
}

// Test Route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server running' });
});

// Routes
import clientRoutes from './src/routes/clientRoutes';
app.use('/api/clients', clientRoutes);

// Vite middleware for development (serves the React frontend)
async function setupFrontend() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve static files from dist
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }
}

setupFrontend().then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
});
