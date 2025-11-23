const {DataTypes} = require('sequelize');
const sequelize = require('../db');

module.exports = sequelize.define('team', {
    name: DataTypes.STRING,
    description: DataTypes.TEXT
})