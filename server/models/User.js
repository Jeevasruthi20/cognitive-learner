const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  parentEmail: { type: String, unique: true },
  parentPhone: String,
  password: String,
  gamesPlayed: {
    type: [String],
    default: [] // ✅ ensures the field always starts as an empty array
  },
  gameProgress: [
    {
      gameName: { type: String, required: true },
      level: { type: Number, required: true },
      stars: { type: Number, default: 0 },
      bestTimeSec: { type: Number, default: null },
      lastPlayedAt: { type: Date, default: Date.now }
    }
  ]
});

module.exports = mongoose.model('User', userSchema);
