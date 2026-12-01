const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const config = require('./config/env');
const requestLogger = require('./middleware/requestLogger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const { apiLimiter } = require('./middleware/rateLimiters');
const healthRoutes = require('./routes/healthRoutes');
const userRoutes = require('./routes/userRoutes');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();

// Security headers
// cross-origin CORP so the react app (diff port) can show images from /uploads
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

// only let our frontend call the api (urls come from CORS_ORIGIN, no wildcard)
app.use(cors({
  origin: config.corsOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Authorization', 'Content-Type']
}));

// Log every request
app.use(requestLogger);

// Parse JSON bodies (max 10kb to block oversized payloads)
app.use(express.json({ limit: '10kb' }));

// Health check
app.use('/health', healthRoutes);

// General rate limit for all API routes
app.use('/api', apiLimiter);

// API routes
app.use('/api/v1/user', userRoutes);
app.use('/api/v1/emp', employeeRoutes);

// Unknown routes -> 404, then centralized error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;