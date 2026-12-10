const express = require('express')
const router = express.Router()
const pokemons = require('../data/pokemons')
const verifierId = require('../middleware/verifierId')
const {chargerPokemon} = require('../middleware/charger')
const db = require("../config/database")


module.exports = router

//renvoie la list des pokemons
router.get('/', async (req,res) => {
    const type = req.query.type

    if (type) {
        const [resultat] = await db.execute("SELECT * FROM pokemons WHERE type=?", [type])
        return res.json(resultat)
    }

    const [pokemons] = await db.execute("SELECT * FROM pokemons")
    res.json(pokemons)
})

//route test : affiche les données envoyées par le client
router.post('/', async (req, res) => {
    const nom = req.body.nom
    const type = req.body.type

    /*
    nom = undefined => false => !false => true
    */
    if (!nom || !type) {
        return res.status(400).json({message: "Le champ nom/type est obligatoire"})
    }

    const [resultat] = await db.execute("INSERT INTO pokemons (nom, type) VALUES (?,?)", [nom, type])

    const nouveauPokemon = {id: resultat.insertId, nom:nom, type:type}
    pokemons.push(nouveauPokemon)

    res.status(201).json(nouveauPokemon)
})

// Renvoie un pokemon choisi aléatoirement
router.get('/aleatoire', async (req,res) => {
    const [lignes] = await db.execute("SELECT * FROM pokemons ORDER BY RAND() LIMIT 1")
    res.json(lignes[0])
})

// renvoie un pokemon a partir de son id
router.get('/:id', verifierId, chargerPokemon, (req, res) => {
    res.json(req.pokemon)
})

// Modifie un pokémon
router.put('/:id', verifierId, (req,res) => {
    const pokemon = pokemons.find(p => p.id === req.id)

    if(!pokemon) {
        return res.status(404).json({message: "Pokémon introuvable"})
    }

    const nom = req.body.nom
    const type = req.body.type

    if (!nom || !type) {
        return res.status(400).json({message: "Les champs nom et type sont obligatoire"})
    }

    pokemon.nom = nom
    pokemon.type = type

    res.json(pokemon)
})

router.delete('/:id', verifierId, (req,res) => {
    const index = pokemons.findIndex(p => p.id === req.id)

    if (index === -1) {
        return res.status(404).json({message: " Pokemon introuvable"})
    }

    pokemons.splice(index,1)

    res.status(204).json()
}) 



module.exports = router