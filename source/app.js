const path = require('node:path')
require("dotenv").config({path: path.join(__dirname, '..', '.env')})
const fs = require('node:fs')
const express = require('express')
const morgan = require('morgan')
const YAML = require('yaml')
const swaggerUi = require('swagger-ui-express')
const {gestionErreur, routeIntrouvable} = require('./middleware/erreur')
const routerPokemons = require('./routes/pokemons')
const routerDresseurs = require('./routes/dresseurs')
const sequelize = require('./config/sequelize')
const routerAuth = require('./routes/auth')


const port = process.env.PORT || 3004
// Appel de la fonction express() pour creer une instance de notre application 
// la variable app represente notre serveur web
const app = express()

//lire le fichier text openapi
const fichierDoc = fs.readFileSync(path.join(__dirname, '..', 'docs', 'openapi.yaml'), 'utf8')
//convertire le text yaml dans un objet js
const documentation = YAML.parse(fichierDoc)

app.use(express.json())
// Affiche chaque reçue dans le terminal
app.use(morgan('dev'))
app.use('/api/pokemons', routerPokemons)
app.use('/api/dresseurs', routerDresseurs)
app.use("/api/auth", routerAuth)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(documentation))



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

app.get('/api/statistiques', (req, res) => {
    res.json({ nombreDeRequetes })
})



// app.use()
app.use(routeIntrouvable)

// Gere tout les erreurs survenues dans les routes
app.use(gestionErreur)


sequelize.authenticate()
    .then(() => console.log("connexion a la bdd réussis"))
    .catch((error) => console.error("connexion a la bdd impossible", error.message))


// demarre le serveur
// Ip donné par le serveur si local ip = undefined 
app.listen(port,process.env.IP, () => {
        console.log(`Serveur démarré sur http://localhost:${port}`)
})