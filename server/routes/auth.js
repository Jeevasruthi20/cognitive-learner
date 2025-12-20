const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Signup
router.post('/signup', async (req, res) => {
  const { name, age, gender, parentEmail, parentPhone, password } = req.body;
  try {
    const existingUser = await User.findOne({ parentEmail });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      age,
      gender,
      parentEmail,
      parentPhone,
      password: hashedPassword
    });

    await newUser.save();
    const token = jwt.sign({ id: newUser._id }, 'secretKey');

    res.status(201).json({
      message: 'User created successfully',
      token,
      userId: newUser._id,
      user: newUser
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { parentEmail, password } = req.body;
  try {
    const user = await User.findOne({ parentEmail });
    if (!user) return res.status(400).json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, 'secretKey');
    res.json({ token, userId: user._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user (Dashboard)
router.get('/user/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add game (basic) + optional level progress
router.post('/user/:id/game', async (req, res) => {
  const { gameName, level, stars, bestTimeSec } = req.body;
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // gamesPlayed list
    if (gameName && !user.gamesPlayed.includes(gameName)) {
      user.gamesPlayed.push(gameName);
    }

    // Level progress upsert
    if (gameName && Number.isFinite(Number(level))) {
      const lvl = Number(level);
      const idx = user.gameProgress.findIndex(p => p.gameName === gameName && p.level === lvl);
      const progress = {
        gameName,
        level: lvl,
        stars: Math.max(0, Math.min(5, Number(stars || 0))),
        bestTimeSec: Number.isFinite(Number(bestTimeSec)) ? Number(bestTimeSec) : null,
        lastPlayedAt: new Date()
      };
      if (idx >= 0) {
        // Keep best stars/time
        const prev = user.gameProgress[idx];
        const combined = {
          ...prev.toObject(),
          stars: Math.max(prev.stars || 0, progress.stars || 0),
          bestTimeSec: (prev.bestTimeSec && progress.bestTimeSec) ? Math.min(prev.bestTimeSec, progress.bestTimeSec) : (prev.bestTimeSec || progress.bestTimeSec),
          lastPlayedAt: progress.lastPlayedAt
        };
        user.gameProgress[idx] = combined;
      } else {
        user.gameProgress.push(progress);
      }
    }

    await user.save();
    res.status(200).json({
      message: 'Progress saved',
      gamesPlayed: user.gamesPlayed,
      gameProgress: user.gameProgress
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
