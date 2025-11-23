const {Employee, Log} = require('../models');

module.exports = {
    listEmployees: async (req, res) => {
        const employees = await Employee.findAll({
            where: {organisationId:req.user.orgId}
        });
        res.json(employees);
    },

    createEmployee: async (req, res) => {
        const employee = await Employee.create({
            ...req.body,
            organisationId:req.user.orgId
        });

        await Log.create({
            organisationId: req.user.orgId,
            userId:req.user.userId,
            action: "employee_created",
            meta: {employeeId: employee.id}
        });
        res.status(201).json(employee);
    }
}