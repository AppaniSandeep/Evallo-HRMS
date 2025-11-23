const sequelize = require('../db');
const Organisation = require('./organisation');
const User = require('./user');
const Employee = require('./employee');
const Team = require('./teams');
const EmployeeTeam = require('./employeeTeam');
const Log = require('./log');
const organisation = require('./organisation');


//Associations
Organisation.hasMany(User);
User.belongs(Organisation);

Organisation.hasMany(Employee);
Employee.belongsTo(Organisation);

Organisation.hasMany(Team);
Team.belongsTo(Organisation);

// Many-to-many employees <> teams

Employee.belongsToMany(Team, {through: EmployeeTeam});
Team.belongsToMany(Employee, {through: EmployeeTeam});

module.exports = {
    sequelize,
    Organisation,
    User,
    Employee,
    Team,
    EmployeeTeam,
    Log
};