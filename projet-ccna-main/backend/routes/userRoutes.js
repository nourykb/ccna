const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Créer ou connecter un utilisateur
router.post('/login', async (req, res) => {
    const { username, curriculum } = req.body;
    try {
        let user = await User.findOne({ username });
        if (!user) {
            user = new User({ username, curriculum });
            await user.save();
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;