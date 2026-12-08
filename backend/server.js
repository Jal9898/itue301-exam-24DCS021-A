require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const requestLogger = require('./middleware/requestLogger');
const registerNotificationListeners = require('./listeners/notificationListener');

const authRoutes = require('./routes/authRoutes');
const hubRoutes = require('./routes/hubRoutes');
const parcelRoutes = require('./routes/parcelRoutes');

const app = express();

// 1. Global request logger
app.use(requestLogger);

// 2. CORS & JSON body parser
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    exposedHeaders: ['X-Cache'],
  })
);
app.use(express.json());

// 3. Register EventEmitter listeners once
registerNotificationListeners();

// Health check
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({ success: true, status: 'SwiftParcel API running' });
});

// 4. API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/hubs', hubRoutes);
app.use('/api/v1/parcels', parcelRoutes);

// 5. 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// 6. Global Error Handler
app.use((err, req, res, next) => {
  console.error('[ERROR]', err.name, err.message);

  // Mongoose ValidationError -> 400
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: messages.join(', '),
    });
  }

  // Mongoose Duplicate Key Error -> 409
  if (err.code === 11000) {
    const duplicateField = Object.keys(err.keyValue || {})[0] || 'field';
    return res.status(409).json({
      success: false,
      message: `Duplicate value for ${duplicateField}. Record already exists.`,
    });
  }

  // Mongoose CastError (invalid ObjectId) -> 400
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid ID format for "${err.path}".`,
    });
  }

  return res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`[SERVER] SwiftParcel API listening on http://localhost:${PORT}`);
  });
});
