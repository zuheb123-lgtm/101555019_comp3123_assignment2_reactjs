// Loads environment variables from the .env file and checks that required ones exist
require('dotenv').config();

const required = ['MONGODB_URI', 'JWT_SECRET', 'CORS_ORIGIN'];

for (const key of required) {
  if (!process.env[key]) {
    console.error(`Missing required environment variable: ${key}. Check your .env file.`);
    process.exit(1);
  }
}

// CORS_ORIGIN can be one url or a few separated by commas
const corsOrigins = process.env.CORS_ORIGIN.split(',')
  .map((o) => o.trim())
  .filter((o) => o.length > 0);

// no wildcard allowed, we only want our own frontend
if (corsOrigins.length === 0 || corsOrigins.includes('*')) {
  console.error('CORS_ORIGIN must be the real frontend url(s), wildcard (*) is not allowed.');
  process.exit(1);
}

module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  corsOrigins
};
