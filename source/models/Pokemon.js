const { DataTypes } = require('sequelize')
const sequelize = require('../config/sequelize')

const Pokemon = sequelize.define('Pokemon', {
    nom: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    type: {
        type: DataTypes.STRING(30),
        allowNull: false
    }

}, {
    tableName: 'pokemons',
    timestamps: false

})

module.exports = Pokemon