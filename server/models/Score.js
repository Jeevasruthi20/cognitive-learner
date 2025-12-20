const mongoose = require('mongoose');

const GameScoreSchema = new mongoose.Schema({
  username: { type: String, required: true },
  game: { type: String, required: true },
  status: { type: String, required: true },
  playedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('GameScore', GameScoreSchema);
