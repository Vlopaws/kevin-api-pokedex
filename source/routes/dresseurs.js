const express = require('express')
const router = express.Router()
const verifierId = require('../middleware/verifierId')
const {chargerDresseur} = require('../middleware/charger')
const db = require("../config/database")
const Dresseur = require('../models/Dresseur')

//renvoie la liste des dresseurs (filtrable par ville)
router.get('/', async (req,res) => {
    const ville = req.query.ville

    if (ville) {
        const resultat = await Dresseur.findAll({where: {ville: ville}})
        return res.json(resultat)
    }

    const dresseurs = await Dresseur.findAll()
    res.json(dresseurs)
})

// Ajoute un dresseur
router.post('/', async (req, res) => {
    const nom = req.body.nom
    const ville = req.body.ville

    /*
    nom = undefined => false => !false => true
    */
    if (!nom || !ville) {
        return res.status(400).json({message: "Les champs nom et ville sont obligatoires"})
    }

    const [resultat] = await db.execute("INSERT INTO dresseurs (nom, ville) VALUES (?,?)", [nom, ville])

    res.status(201).json({id: resultat.insertId, nom:nom, ville:ville})
})

// Renvoie le nombre de dresseurs (à déclarer avant /:id)
router.get('/nombre', async (req,res) => {
    const total = await Dresseur.count()
    res.json({ total: total })
})

// renvoie un dresseur a partir de son id
router.get('/:id', verifierId, chargerDresseur, (req,res) => {
    res.json(req.dresseur)
})

// Modifie un dresseur
router.put('/:id', verifierId, chargerDresseur, async (req,res) => {
    const nom = req.body.nom
    const ville = req.body.ville

    if (!nom || !ville) {
        return res.status(400).json({message: "Les champs nom et ville sont obligatoires"})
    }

    await db.execute("UPDATE dresseurs SET nom=?, ville=? WHERE id=?", [nom, ville, req.id])

    res.json({id: req.id, nom:nom, ville:ville})
})

// Supprime un dresseur
router.delete('/:id', verifierId, async (req,res) => {
    const [resultat] = await db.execute("DELETE FROM dresseurs WHERE id=?", [req.id])

    if (resultat.affectedRows === 0) {
        return res.status(404).json({message: "Dresseur introuvable"})
    }

    res.status(204).json()
})

module.exports = router
