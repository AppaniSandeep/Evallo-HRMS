const {Team, EmployeeTeam, Log} = require('../models');

module.exports ={
    listTeams: async (req, res) => {
        const teams = await Team.findAll({
            where: {organisationId: req.user.orgId}
        });
        res.json(teams);
    },

    createTeam: async (req, res) => {
        const team = await Team.create({
            ...req.body,
            organisationId: req.user.orgId
        });

        await Log.create({organisationId:req.user.orgId,
            userId: req.user.userId,
            action: 'team_created',
            meta: {teamId: team.id}
        });

        res.status(201).json(team);
    },

    assignEmployee: async (req, res) => {
        const {teamId} = req.params;
        const {employeeId} = req.body;

        await EmployeeTeam.create({employeeId, teamId});

        await Log.create({
            organisationId: req.user.orgId,
            userId: req.user.userId,
            action: 'assigned_employee',
            meta: {employeeId, teamId}
        });

        res.json({message: 'Assigned'});

    }
};