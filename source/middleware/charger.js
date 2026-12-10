// Cherche le Pokémon correspondant a req.id

const Pokemon = require('../models/Pokemon')
const Dresseur = require('../models/Dresseur')

const chargerPokemon = async (req, res, next) => {
    //renvoie un seul objet ou null si aucun pok trouvé
    const pokemon = await Pokemon.findByPk(req.id)

    if (!pokemon) {
        return res.status(404).json({ message : 'Pokémon introuvable' })
    }

    req.pokemon = pokemon
    next()
}

// Cherche le dresseur correspondant à req.id
const chargerDresseur = async (req,res, next) => {
    const dresseur = await Dresseur.findByPk(req.id)

    if (!dresseur) {
        return res.status(404).json({ message: 'Dresseur introuvable'})
    }

    req.dresseur = dresseur
    next()
}

module.exports = {chargerPokemon, chargerDresseur}