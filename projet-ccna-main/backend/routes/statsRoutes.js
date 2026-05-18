const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');

// Route pour récupérer les statistiques globales (utilisée par ton Dashboard)
router.get('/global', statsController.getGlobalStats);

module.exports = router;