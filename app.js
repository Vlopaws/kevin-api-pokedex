const express = require('express')
const { randomInt } = require('crypto')
const morgan = require('morgan')

let nombreDeRequetes = 0

// Appel de la fonction express() pour creer une instance de notre application 
// la variable app represente notre serveur web
const app = express()

// indique sur quel port le serveur ecoute les requetes envoye par les clients
const port = 3000

const pokemons = [
    {id: 1, nom: 'Bulbizzare', type: 'plante'},
    {id: 4, nom: 'Salameche', type: 'feu'},
    {id: 7, nom: 'Carapuce', type: 'eau'},
    {id: 25, nom: 'pikachu', type: 'electrik'},
    {id: 37, nom: 'goupix', type: 'feu'}
]

const dresseurs = [
    { id: 1, nom: 'Sacha', ville: 'bourg-palette' },
    { id: 2, nom: 'Ondine', ville: 'azuria' },
    { id: 3, nom: 'Pierre', ville: 'argenta' },
    { id: 4, nom: 'Régis', ville: 'bourg-palette' }
]

// Affiche chaque reçue dans le terminal
app.use(morgan('dev'))

const verifierId = (req,res,next) => {
    const id = Number(req.params.id)

    if(Number.isNaN(id)) {
        res.status(400).json ({ message : "l'id doit être un nombre"})
    }

    req.id = id 
    next()
}




app.get('/', (req, res) => {
    // le corps de la fonction
    // Renvoie une chaine de caractere au navigateur
    res.send('bienvenue sur mon API')
})

app.get('/api/version', (req,res) => {
    res.send('1.0.0')
})

app.get('/api/status', (req,res) => {
    res.send('API opérationnelle')
})

//renvoie la list des pokemons
app.get('/api/pokemons', (req,res) => {
    const type = req.query.type

    if (type) {
        const resultat = pokemons.filter(p => p.type === type)
        return res.json(resultat)
    }

    res.json(pokemons)
})

// Renvoie un pokemon choisi aléatoirement
app.get('/api/pokemons/aleatoire', (req,res) => {
    const index = randomInt(pokemons.length)

    res.json(pokemons[index])
})

// renvoie un pokemon a partir de son id
app.get('/api/pokemons/:id',verifierId, (req, res) => {

    const pokemon = pokemons.find(p => p.id === req.id)

    if(!pokemon) {
        return res.status(404).json({message: 'Pokemon introuvable'})
    }
    res.json(pokemon)
})


app.get('/api/dresseurs', (req,res) => {
    res.json(dresseurs)
})

app.get('/api/dresseurs/:id', verifierId,(req,res) => {

    const dresseur = dresseurs.find(d => d.id === req.id)
    
    if(!dresseur) {
        return res.status(404).json({message: 'Dresseurs introuvable'})
    }

    res.json(dresseur)
})

app.get('/api/statistiques', (req, res) => {
    res.json({ nombreDeRequetes })
})


app.get('/api/test-erreur', (req,res) => {
    throw new Error('Erreur volontaire pourle test')
})

app.use((req, res, next) => {
    res.status(404).json({message : `la route ${req.method} ${req.url} n'existe pas`})
})

// Gere tout les erreurs survenues dans les routes
app.use((err, req,res,next) => {
    console.log(err)
    res.status(500).json ({message: 'Erreur interne du serveur'})
})

// demarre le serveur
app.listen(port,() => {
        console.log(`Serveur démarré sur http://localhost:${port}`)
})