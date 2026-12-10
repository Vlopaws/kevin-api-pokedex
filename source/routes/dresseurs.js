const express = require('express')
const router = express.Router()
const dresseurs = require('../data/dresseurs')
const verifierId = require('../middleware/verifierId')
const {chargerDresseur} = require('../middleware/charger')
const db = require("../config/database")

//renvoie la liste des dresseurs (filtrable par ville)
router.get('/', async (req,res) => {
    const ville = req.query.ville

    if (ville) {
        const [resultat] = await db.execute("SELECT * FROM dresseurs WHERE ville=?", [ville])
        return res.json(resultat)
    }

    const [lignes] = await db.execute("SELECT * FROM dresseurs")
    res.json(lignes)
})

// Ajoute un dresseur
router.post('/', (req, res) => {
    const nom = req.body.nom
    const ville = req.body.ville

    /*
    nom = undefined => false => !false => true
    */
    if (!nom || !ville) {
        return res.status(400).json({message: "Le champ nom/ville est obligatoire"})
    }

    let idMax = 0
    for(const dresseur of dresseurs) {
        if(dresseur.id > idMax) {
            idMax = dresseur.id
        }
    }

    const nouveauDresseur = {id: idMax + 1, nom:nom, ville:ville}
    dresseurs.push(nouveauDresseur)

    res.status(201).json(nouveauDresseur)
})

// Renvoie le nombre de dresseurs (à déclarer avant /:id)
router.get('/nombre', async (req,res) => {
    const [lignes] = await db.execute("SELECT COUNT(*) AS total FROM dresseurs")
    res.json(lignes[0])
})

// renvoie un dresseur a partir de son id
router.get('/:id', verifierId, chargerDresseur, (req,res) => {
    res.json(req.dresseur)
})

// Modifie un dresseur
router.put('/:id', verifierId, (req,res) => {
    const dresseur = dresseurs.find(d => d.id === req.id)

    if (!dresseur) {
        return res.status(404).json({message: "Dresseur introuvable"})
    }

    const nom = req.body.nom
    const ville = req.body.ville

    if (!nom || !ville) {
        return res.status(400).json({message: "Les champs nom et ville sont obligatoire"})
    }

    dresseur.nom = nom
    dresseur.ville = ville

    res.json(dresseur)
})

// Supprime un dresseur
router.delete('/:id', verifierId, (req,res) => {
    const index = dresseurs.findIndex(d => d.id === req.id)

    if (index === -1) {
        return res.status(404).json({message: "Dresseur introuvable"})
    }

    dresseurs.splice(index,1)

    res.status(204).json()
})

module.exports = router
