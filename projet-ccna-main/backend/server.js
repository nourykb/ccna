const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// =======================
// 🔧 Middleware
// =======================
app.use(cors());
app.use(express.json());

// =======================
// 📦 Import Routes
// =======================
const userRoutes = require('./routes/userRoutes');
const questionRoutes = require('./routes/questionRoutes');
const statsRoutes = require('./routes/statsRoutes');
const pduController = require('./controllers/pduController');

// =======================
// 🚏 API Routes
// =======================
app.use('/api/users', userRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/stats', statsRoutes);

// PDU (CCNA feature 🔥)
app.get('/api/pdu/headers', pduController.generatePDUHeaders);

// =======================
// 🩺 Health Check (Docker)
// =======================
app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

// =======================
// 🧪 Test Route
// =======================
app.get('/', (req, res) => {
    res.send("API Network Game Online 🚀");
});

// =======================
// ❌ Gestion erreurs globales
// =======================
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        error: "Internal Server Error",
        details: err.message
    });
});

// =======================
// 🗄️ Connexion MongoDB
// =======================
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/networkGame';

mongoose.connect(mongoURI)
    .then(() => {
        console.log("✅ Connecté à MongoDB");

        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error("❌ Erreur MongoDB :", err);
    });