const Utilisateur = require("../models/Utilisateur")
const express = require('express')
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken')
const verifierJeton = require('../middleware/verifierJeton')

const router = express.Router()

//créer un compte 
router.post('/inscription', async (req, res) => {
    const email = req.body.email
    const motDePasse = req.body.motDePasse

    if(!email || !motDePasse) {
        return res.status(400).json({message: "Les champs email et mot_de_passe sont obligatoires"})
    }

    if(!email.includes("@")) {
        return res.status(400).json({message: "l'email n'est pas valide"})
    }

    if(motDePasse.length < 8) {
        return res.status(400).json({message: "le mot de passe doit contenir au moins 8 caractères."})
    }

    const utilisateurExistant = await Utilisateur.findOne({
        where: { email: email }
    })

    if (utilisateurExistant) {
        return res.status(409).json({message: "Cet email est déjà utilisé"})
}


    //10 = cout de calcul, plus il est élevé et plus cela sera lent a casser
    const hash = await bcrypt.hash(motDePasse, 10)

    const utilisateur = await Utilisateur.create({email: email, mot_de_passe: hash})

    res.status(201).json({id: utilisateur.id, email: utilisateur.email, role: utilisateur.role})
})

//connecte un utilisatuer et lui renvoie un jeton
router.post("/connexion", async (req,res) => {
    const email = req.body.email
    const motDePasse = req.body.motDePasse

    if(!email || !motDePasse) {
        return res.status(400).json({message: "Les champs email et mot_de_passe sont obligatoires"})
    }

    //fondOne qui retourne la premiere ligne qui respect le where, ou null
    const utilisateur = await Utilisateur.findOne({where: {email: email}})

    if(!utilisateur) {
        return res.status(401).json({message : 'email ou mot de passe incorrect'})
    }


    // compare() hashe le mot de passe reçu puis le comparer avec le hash en BDD
    const motDePasseCorrect = await bcrypt.compare(motDePasse, utilisateur.mot_de_passe)

    if (!motDePasseCorrect) {
        return res.status(401)
    }

    // sign (contenu, secret, options) => jeton
    const jeton = jwt.sign(
        {id: utilisateur.id, role : utilisateur.role},
        process.env.JWT_SECRET,
        {expiresIn: '1h'}
    )

    res.json({jeton: jeton})
})

router.get("/moi", verifierJeton, async (req, res) => {

    const utilisateur = await Utilisateur.findByPk(
        req.utilisateur.id,
        { attributes: ['id', 'email', 'role'] }
    )

    return res.json(utilisateur)
})

module.exports = router