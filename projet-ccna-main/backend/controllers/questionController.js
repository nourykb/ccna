const Question = require('../models/Question');

exports.getQuestions = async (req, res) => {
  try {
    const { level, topic } = req.query;

    let filter = {};
    if (level) filter.level = level;
    if (topic) filter.topic = topic;

    const questions = await Question.find(filter);

    res.json(questions || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};