const jwt = require("jsonwebtoken")

//vérifier le jeton envoyé dans l'entête auth
const verifierJeton = (req, res, next) => {
    const entete = req.headers.authorization

    // Format attendu "bearer eyjdfjazeb"
    if (!entete || entete.startsWith('Bearer ')) {
        return res.status(401).json({message: "jeton manquant"})
    }

    const jeton = entete.split(' ')[1]

    try {
        //si jeton valide alors verify renvoie son contenu {id, role, iat, exp}
        req.utilisateur = jwt.verify(jeton, process.env.JWT_SECRET)
    } catch (error) {
        return res.status(401).json({message: "Jeton invalide ou expiré"})
    }
    
    next()
}

module.exports = verifierJeton