const mongoose = require('mongoose');
const logger = require('../utils/logger');

// db name for assignment 2
const DB_NAME = 'comp3123_assignment2';

async function connectDB(uri) {
  await mongoose.connect(uri, { dbName: DB_NAME });
  logger.info('MongoDB connected', { database: mongoose.connection.name });
}

module.exports = connectDB;