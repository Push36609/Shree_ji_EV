import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDb } from './models/dbInit.js';
import scooterRoutes from './routes/scooterRoutes.js';
import testRideRoutes from './routes/testRideRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import galleryRoutes from './routes/galleryRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '25mb' }));

// Routes
app.use('/api/scooters', scooterRoutes);
app.use('/api/test-ride', testRideRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/admin', adminRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Electric Scooty API' });
});

// Initialize DB and start server
const startServer = async () => {
  try {
    // This will create the database and tables if they don't exist
    await initDb();
    
    app.listen(PORT, () => {
      console.log(`Backend server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to initialize database. Server cannot start.', error.message);
    process.exit(1);
  }
};

startServer();
