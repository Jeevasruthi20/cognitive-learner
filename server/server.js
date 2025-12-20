const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Score = require('./models/Score');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:3000';

// Middleware
const allowedOrigins = new Set([
  FRONTEND_ORIGIN,
  'http://localhost:3000',
  'http://127.0.0.1:3000'
]);

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin) return callback(null, true); // allow non-browser tools
    if (allowedOrigins.has(origin)) return callback(null, true);
    return callback(null, false);
  },
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/brainbloom', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// API to save game score
app.post('/api/game/score', async (req, res) => {
  try {
    const { username, game, status, timeTaken } = req.body;

    if (!username || !game || !status) {
      return res.status(400).json({ message: 'username, game, and status are required' });
    }

    const newResult = new Score({
      username,
      game,
      status,
      timeTaken: timeTaken || 0,
      datePlayed: new Date()
    });

    await newResult.save();
    res.status(201).json({ message: 'Score saved successfully', result: newResult });

  } catch (err) {
    console.error('Error saving score:', err);
    res.status(500).json({ message: 'Error saving score', error: err.message });
  }
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
