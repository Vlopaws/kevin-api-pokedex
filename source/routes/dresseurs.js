const express = require('express')
const router = express.Router()
const dresseurs = require('../data/dresseurs')
const verifierId = require('../middleware/verifierId')
const {chargerDresseur} = require('../middleware/charger')

//renvoie la liste des dresseurs (filtrable par ville)
router.get('/', (req,res) => {
    const ville = req.query.ville

    if (ville) {
        const resultat = dresseurs.filter(d => d.ville === ville)
        return res.json(resultat)
    }

    res.json(dresseurs)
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
router.get('/nombre', (req,res) => {
    res.json({ total: dresseurs.length })
})

// renvoie un dresseur a partir de son id
router.get('/:id', verifierId, chargerDresseur, (req,res) => {
    res.json(req.dresseur)
})

// Modifie un dresseur
router.put('/:id', verifierId, chargerDresseur, (req,res) => {
    const nom = req.body.nom
    const ville = req.body.ville

    if (!nom || !ville) {
        return res.status(400).json({message: "Les champs nom et ville sont obligatoire"})
    }

    req.dresseur.nom = nom
    req.dresseur.ville = ville

    res.json(req.dresseur)
})

// Supprime un dresseur
router.delete('/:id', verifierId, chargerDresseur, (req,res) => {
    const index = dresseurs.findIndex(d => d.id === req.id)

    dresseurs.splice(index,1)

    res.status(204).json()
})

module.exports = router
