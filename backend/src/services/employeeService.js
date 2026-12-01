const Employee = require('../models/Employee');
const AppError = require('../utils/AppError');
const logger = require('../utils/logger');
const { toPicturePath, deletePictureByPath } = require('./fileService');
const escapeRegex = require('../utils/escapeRegex');

// Every query below filters by BOTH the employee ID and the owner (user) ID,
// so a user can never read, change or delete another user's employee.

// Returns the employee only if it belongs to userId
async function getOwnedEmployee(eid, userId) {
  const employee = await Employee.findOne({ _id: eid, user: userId });
  if (employee) return employee;

  // Not found for this user -> work out whether it exists at all (403) or not (404)
  const existsForSomeoneElse = await Employee.exists({ _id: eid });
  if (existsForSomeoneElse) {
    logger.warn('Authorization failed: cross-user employee access blocked', { userId, employeeId: eid });
    throw new AppError(403, 'Forbidden. This employee belongs to another user.');
  }

  throw new AppError(404, 'Employee not found');
}

async function listEmployees(userId) {
  return Employee.find({ user: userId }).sort({ created_at: -1 });
}

// partial, case-insensitive match on department and/or position.
// always filtered by user so you only ever search your own employees
async function searchEmployees(userId, { department, position }) {
  const filter = { user: userId };
  if (department) filter.department = { $regex: escapeRegex(department), $options: 'i' };
  if (position) filter.position = { $regex: escapeRegex(position), $options: 'i' };
  return Employee.find(filter).sort({ created_at: -1 });
}

// file = req.file from multer (or undefined if no pic was sent)
async function createEmployee(userId, data, file) {
  // Owner is set from the authenticated user, not from the request body
  const profile_picture = file ? toPicturePath(file.filename) : null;
  return Employee.create({ ...data, profile_picture, user: userId });
}

async function updateEmployee(eid, userId, data, file) {
  // 403/404 here -> the upload middleware deletes the new file
  const employee = await getOwnedEmployee(eid, userId);
  const oldPicture = employee.profile_picture;

  Object.assign(employee, data);
  if (file) {
    employee.profile_picture = toPicturePath(file.filename);
  }
  await employee.save();

  // only remove the old pic after the new one is saved ok
  if (file && oldPicture) {
    await deletePictureByPath(oldPicture);
  }
  return employee;
}

async function deleteEmployee(eid, userId) {
  const employee = await getOwnedEmployee(eid, userId);
  await Employee.deleteOne({ _id: employee._id, user: userId });

  // employee is gone so delete their pic too
  await deletePictureByPath(employee.profile_picture);
}

module.exports = {
  getOwnedEmployee,
  listEmployees,
  searchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee
};