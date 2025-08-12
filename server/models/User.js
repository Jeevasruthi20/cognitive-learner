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
  }
});

module.exports = mongoose.model('User', userSchema);
