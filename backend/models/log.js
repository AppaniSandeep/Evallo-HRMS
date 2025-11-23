const {DataTypes} = require('sequelize');

const sequelize = require('../db');

module.exports = sequelize.define('log', {
    action: DataTypes.STRING,
    meta: DataTypes.JSON,
});
