const express = require('express');
const router = express.Router();
const Score = require('../models/Score');

// Save a new score
router.post('/', async (req, res) => {
  try {
    const { username, game, status } = req.body;
    const newScore = new Score({ username, game, status });
    await newScore.save();
    res.status(201).json(newScore);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all scores
router.get('/', async (req, res) => {
  try {
    const scores = await Score.find().sort({ playedAt: -1 });
    res.json(scores);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
