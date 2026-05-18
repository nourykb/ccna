const mongoose = require('mongoose');
const Question = require('./models/Question'); // Vérifie bien le chemin

const questions = [
  {
    question: "What does NAT do?",
    options: [
      "Translate private IP to public IP",
      "Route packets",
      "Encrypt data"
    ],
    correctAnswer: 0,
    level: 2,
    topic: "NAT",
    explanation: "NAT allows private networks to access internet",
    highlight: "Very important in CCNA"
  },
  {
    question: "OSPF is which type?",
    options: [
      "Distance Vector",
      "Link State",
      "Hybrid"
    ],
    correctAnswer: 1,
    level: 3,
    topic: "OSPF",
    explanation: "OSPF uses link-state algorithm",
    highlight: "Uses SPF (Dijkstra)"
  }
];

mongoose.connect('mongodb://localhost:27017/networkGame')
    .then(async () => {
        await Question.deleteMany(); // On vide pour éviter les doublons
        await Question.insertMany(questions);
        console.log("Database Seeded ! 🌱");
        process.exit();
    });