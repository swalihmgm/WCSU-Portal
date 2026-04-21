require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

// Initialize Express App
const app = express();

// Security and Utility Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Database Connection
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`\x1b[32m✔ MongoDB Connected: ${conn.connection.host}\x1b[0m`);
    } catch (error) {
        console.error(`\x1b[31m✘ Error: ${error.message}\x1b[0m`);
        process.exit(1);
    }
};

// Basic Root Route
app.get('/', (req, res) => {
    res.json({ message: 'WCSU API is running...' });
});

// Import Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/committees', require('./routes/committeeRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/settings', require('./routes/settingRoutes'));

// Global Error Handler
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

// Start Server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`\x1b[36m🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}\x1b[0m`);
    });
});
