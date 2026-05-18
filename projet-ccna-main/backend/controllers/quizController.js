exports.getQuestion = async (req, res) => {
    try {
        const { profile, level } = req.query; 
        // On cherche une question qui correspond AU PROFIL et AU NIVEAU DE JEU
        const question = await Question.findOne({ profile: profile, level_id: level });
        res.json(question);
    } catch (err) {
        res.status(500).send("Erreur Serveur");
    }
};