const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    curriculum: { 
        type: String, 
        required: true, 
        enum: ['Licence_SEIOT', 'Cycle_Info', 'Master_MPESRV'] 
    },
    currentLevel: { type: Number, default: 1 }, // Niveau de la ville (1 à 4)
    score: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);