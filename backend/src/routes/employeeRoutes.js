const express = require('express');
const employeeController = require('../controllers/employeeController');
const authenticate = require('../middleware/auth');
const validate = require('../middleware/validate');
const { uploadProfilePicture } = require('../middleware/upload');
const {
  createEmployeeRules,
  getEmployeeRules,
  updateEmployeeRules,
  deleteEmployeeRules,
  searchEmployeeRules
} = require('../validators/employeeValidators');

const router = express.Router();

// Every employee route requires a valid JWT
router.use(authenticate);

router.get('/employees', employeeController.getAllEmployees);
// search has to be above /employees/:eid or "search" gets treated like an id
router.get('/employees/search', searchEmployeeRules, validate, employeeController.searchEmployees);
// multer goes first so the multipart text fields are in req.body before validating
router.post('/employees', uploadProfilePicture, createEmployeeRules, validate, employeeController.createEmployee);
router.get('/employees/:eid', getEmployeeRules, validate, employeeController.getEmployeeById);
router.put('/employees/:eid', uploadProfilePicture, updateEmployeeRules, validate, employeeController.updateEmployee);
router.delete('/employees', deleteEmployeeRules, validate, employeeController.deleteEmployee);

module.exports = router;