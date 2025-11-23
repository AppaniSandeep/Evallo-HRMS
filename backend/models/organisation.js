const {DataTypes} = require('sequelize');
const sequelize = require("../db");

module.exports = sequelize.define('organisation', {
    name: DataTypes.STRING
})