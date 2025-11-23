const {DataTypes} = require('sequelize');

const sequelize = require('../db');

module.exports = sequelize.define('employee', {
    first_name: DataTypes.STRING,
    last_name: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING
});