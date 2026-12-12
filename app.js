require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { errors } = require('celebrate');

const { PORT, MONGODB_URI } = require('./utils/config');
const routes = require('./routes');
const { requestLogger, errorLogger } = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Rate limiter to prevent abuse
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});

// Connect to MongoDB
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Security & parsing middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Request logger & rate limiter
app.use(requestLogger);
app.use(limiter);

// Main API routes
app.use('/', routes);

// Error logging & handling
app.use(errorLogger);
app.use(errors()); // celebrate validation errors
app.use(errorHandler); // centralized custom error handler

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
