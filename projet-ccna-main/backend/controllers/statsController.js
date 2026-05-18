const User = require('../models/User');

exports.getGlobalStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const distribution = await User.aggregate([
            { $group: { _id: "$curriculum", count: { $sum: 1 } } }
        ]);
        res.json({
            totalUsers,
            distribution,
            status: "Systems Operational ✅"
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};