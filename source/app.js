const express = require('express')
const { randomInt } = require('crypto')
const morgan = require('morgan')
const { cpSync } = require('fs')
const pokemons = require('./data/pokemons')
const dresseurs = require('./data/dresseurs')
const verifierId = require('./middleware/verifierId')
const {chargerPokemon, chargerDresseur} = require('./middleware/charger')
const {gestionErreur, routeIntrouvable} = require('./middleware/erreur')
const routerPokemons = require('./routes/pokemons')



const port = 3004
// Appel de la fonction express() pour creer une instance de notre application 
// la variable app represente notre serveur web
const app = express()

app.use(express.json())
// Affiche chaque reçue dans le terminal
app.use(morgan('dev'))
app.use('/api/pokemons', routerPokemons)




let nombreDeRequetes = 0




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


app.post('/api/dresseurs', (req, res) => {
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


app.get('/api/dresseurs', (req,res) => {
    res.json(dresseurs)
})

app.get('/api/dresseurs/:id', verifierId, chargerDresseur, (req,res) => {

    const dresseur = dresseurs.find(d => d.id === req.id)
    
    if(!dresseur) {
        return res.status(404).json({message: 'Dresseurs introuvable'})
    }

    res.json(dresseur)
})

app.get('/api/statistiques', (req, res) => {
    res.json({ nombreDeRequetes })
})



// app.use()
app.use(routeIntrouvable)

// Gere tout les erreurs survenues dans les routes
app.use(gestionErreur)

// demarre le serveur
app.listen(port,() => {
        console.log(`Serveur démarré sur http://localhost:${port}`)
})