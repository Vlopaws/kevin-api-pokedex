

const routeIntrouvable = (req, res, next) => {
    res.status(404).json({message : `la route ${req.method} ${req.url} n'existe pas`})
}


const gestionErreur = (err, req, res, next) => {
    console.log(err)
    res.status(500).json ({message: 'Erreur interne du serveur'})
}

module.exports = {routeIntrouvable, gestionErreur}