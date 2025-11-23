const {DataTypes} = require('sequelize');

const sequelize = require('../db');

module.exports = sequelize.define('employTeam', {
    assigned_at: {type:DataTypes.Date, defaultValue: DataTypes.Now}
});