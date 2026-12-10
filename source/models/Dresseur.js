const { DataTypes } = require('sequelize')
const sequelize = require('../config/sequelize')

const Dresseur = sequelize.define('Dresseur', {
    nom: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    ville: {
        type: DataTypes.STRING(50),
        allowNull: false
    }

}, {
    tableName: 'dresseurs',
    timestamps: false

})

module.exports = Dresseur
