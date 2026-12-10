// Cherche le Pokémon correspondant a req.id

const db = require("../config/database")

const chargerPokemon = async (req, res, next) => {
    const [lignes] = await db.execute("SELECT * FROM pokemons WHERE id=?", [req.id])
    const pokemon = lignes[0]

    if (!pokemon) {
        return res.status(404).json({ message : 'Pokémon introuvable' })
    }

    req.pokemon = pokemon
    next()
}

// Cherche le dresseur correspondant à req.id
const chargerDresseur = async (req,res, next) => {
    const [lignes] = await db.execute("SELECT * FROM dresseurs WHERE id=?", [req.id])
    const dresseur = lignes[0]

    if (!dresseur) {
        return res.status(404).json({ message: 'Dresseur introuvable'})
    }

    req.dresseur = dresseur
    next()
}

module.exports = {chargerPokemon, chargerDresseur}