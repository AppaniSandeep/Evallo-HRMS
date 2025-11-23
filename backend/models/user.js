const {DataTypes} = require('sequelize');
const sequelize = require('../db');

module.exports = sequelize.define('user', {
    email: {type: DataTypes.STRING, unique:true},
    password_hash: DataTypes.STRING,
    name: DataTypes.STRING
});