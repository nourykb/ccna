const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: String,
  options: [String],
  correctAnswer: Number,
  level: Number,
  topic: String,        // 🔥 CCNA topic
  explanation: String,
  highlight: String     // 🔥 pour UI
});

module.exports = mongoose.model('Question', questionSchema);