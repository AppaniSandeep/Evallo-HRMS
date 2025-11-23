const express = require("express");
const router =express.Router();

const {authMiddleware} = require("../middlewares/authMiddleware");

const {createEmployee, listEmployees} = require("../controllers/employeeController");

router.use(authMiddleware);

router.get('/', listEmployees);        // Get /api/employees
router.post('/', createEmployee);      // POST /api/employees

module.exports = router;