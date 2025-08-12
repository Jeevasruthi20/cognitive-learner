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
      password: hashedPassword,
      gamesPlayed: []
    });

    await newUser.save();
    const token = jwt.sign({ id: newUser._id }, 'secretKey');

    res.status(201).json({
      message: 'User created successfully',
      token,
      userId: newUser._id,
      user: {
        id: newUser._id,
        name: newUser.name,
        age: newUser.age,
        gender: newUser.gender,
        parentEmail: newUser.parentEmail,
        parentPhone: newUser.parentPhone,
        gamesPlayed: newUser.gamesPlayed
      }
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

// Get user data (Dashboard)
router.get('/user/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add game to gamesPlayed
router.post('/user/:id/game', async (req, res) => {
  const { gameName } = req.body;
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // ✅ Prevent duplicate entries
    if (!user.gamesPlayed.includes(gameName)) {
      user.gamesPlayed.push(gameName);
      await user.save();
    }

    res.status(200).json({ message: 'Game added successfully', gamesPlayed: user.gamesPlayed });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
