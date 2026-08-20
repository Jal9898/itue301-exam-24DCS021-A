const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

// Import custom middleware
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const appointmentRoutes = require('./routes/appointments');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/medcare_db';

/**
 * 1. Standard Built-in & Third-party Middleware
 */
// Enable CORS for frontend communication (Task 4)
app.use(cors());

// Parse incoming JSON payloads
app.use(express.json());

/**
 * 2. Task 3: Global Custom Request Logger Middleware
 * Applied globally to all routes
 */
app.use(requestLogger);

/**
 * 3. Mount REST API Routes
 */
app.use('/api/v1', appointmentRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'MedCare Plus Hospital Appointment System API is running',
    version: '1.0.0'
  });
});

/**
 * 4. Task 3: Global Error-Handling Middleware
 * MUST be defined as the LAST middleware in the chain
 */
app.use(errorHandler);

/**
 * 5. Task 5: MongoDB Connection using Mongoose
 */
const connectDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`[DATABASE] MongoDB Connected successfully to: ${MONGO_URI}`);
  } catch (error) {
    console.warn(`[DATABASE WARNING] MongoDB connection failed: ${error.message}`);
    console.warn(`[DATABASE WARNING] REST in-memory API (Tasks 3 & 4) remains active.`);
  }
};

// Connect to MongoDB
connectDatabase();

/**
 * 6. Start the Express Server
 */
app.listen(PORT, () => {
  console.log(`[SERVER] MedCare Plus Express server running on port ${PORT}`);
  console.log(`[SERVER] Endpoints available at: http://localhost:${PORT}/api/v1/appointments`);
  console.log(`[SERVER] Doctors list available at: http://localhost:${PORT}/api/v1/doctors`);
});
