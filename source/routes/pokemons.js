const express = require('express')
const router = express.Router()
const verifierId = require('../middleware/verifierId')
const {chargerPokemon} = require('../middleware/charger')
const db = require("../config/database")
const Pokemon = require ('../models/Pokemon')
const sequelize = require('../config/sequelize')
const verifierJeton = require('../middleware/verifierJeton')
const verifierAdmin = require('../middleware/verifierAdmin')

module.exports = router

//renvoie la list des pokemons
router.get('/', async (req,res) => {
    const type = req.query.type

    if (type) {
        const resultat = await Pokemon.findAll({where: {type: type}})
        return res.json(resultat)
    }

    const pokemons = await Pokemon.findAll()
    res.json(pokemons)
})


router.post('/', verifierJeton, async (req, res) => {
    const nom = req.body.nom
    const type = req.body.type

    /*
    nom = undefined => false => !false => true
    */
    if (!nom || !type) {
        return res.status(400).json({message: "Le champ nom/type est obligatoire"})
    }

    const nouveauPokemon = await Pokemon.create({nom: nom, type: type})

    res.status(201).json(nouveauPokemon)
})

// Renvoie un pokemon choisi aléatoirement
router.get('/aleatoire', async (req,res) => {
    const pokemon = await Pokemon.findOne({ order: sequelize.random() })
    res.json(pokemon)
})

// renvoie un pokemon a partir de son id
router.get('/:id', verifierId, chargerPokemon, (req, res) => {
    res.json(req.pokemon)
})

// Modifie un pokémon
router.put('/:id',verifierJeton, verifierId, chargerPokemon, async (req,res) => {

    const nom = req.body.nom
    const type = req.body.type

    if (!nom || !type) {
        return res.status(400).json({message: "Les champs nom et type sont obligatoire"})
    }

    // 1er objet, SET (nv valeurs), 2eme objet = where (quelle ligne dans la table)
    // Sans where toutes les lignes de la table pokemon seront modifiés
    await Pokemon.update({nom: nom, type: type}, {where: {id: req.id}})

    res.json({id:req.id, nom:nom, type:type})
})

router.delete('/:id', verifierJeton, verifierAdmin, verifierId, async (req,res) => {
    const nombre = await Pokemon.destroy({where: {id: req.id}})

    if(nombre === 0) {
        return res.status(404).json({message: "Pokemon introuvable"})
    }
    res.status(204).json()
}) 



module.exports = router