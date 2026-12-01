import { EMAIL_REGEX } from './authValidation'

// client side checks for the employee form, same rules as the backend (a1 employeeValidators.js)

export const MAX_PICTURE_SIZE = 2 * 1024 * 1024 // 2 MB, same as multer
const PICTURE_TYPES = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/webp': ['.webp'],
}
export const PICTURE_ACCEPT = Object.keys(PICTURE_TYPES).join(',')

// today as YYYY-MM-DD in local time (for the date input max + future check)
export function todayString() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function checkText(errors, values, field, label, max) {
  const v = (values[field] || '').trim()
  if (!v) errors[field] = `${label} is required`
  else if (v.length > max) errors[field] = `${label} must be at most ${max} characters`
}

export function validateEmployee(values) {
  const errors = {}

  checkText(errors, values, 'first_name', 'First name', 50)
  checkText(errors, values, 'last_name', 'Last name', 50)

  const email = (values.email || '').trim()
  if (!email) errors.email = 'Email is required'
  else if (!EMAIL_REGEX.test(email)) errors.email = 'Email must be a valid email address'
  else if (email.length > 100) errors.email = 'Email must be at most 100 characters'

  checkText(errors, values, 'position', 'Position', 100)
  checkText(errors, values, 'department', 'Department', 100)

  const salaryText = String(values.salary ?? '').trim()
  const salary = Number(salaryText)
  if (!salaryText) errors.salary = 'Salary is required'
  else if (!Number.isFinite(salary) || salary <= 0) errors.salary = 'Salary must be a positive number'
  else if (salary > 10000000) errors.salary = 'Salary must be at most 10,000,000'

  const date = values.date_of_joining || ''
  if (!date) errors.date_of_joining = 'Date of joining is required'
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(date).getTime())) {
    errors.date_of_joining = 'Date of joining must be a valid date (YYYY-MM-DD)'
  } else if (date > todayString()) errors.date_of_joining = 'Date of joining cannot be in the future'

  return errors
}

// returns an error message or '' if the picture is ok
export function validatePicture(file) {
  if (!file) return ''
  const exts = PICTURE_TYPES[file.type]
  const name = file.name.toLowerCase()
  if (!exts || !exts.some((ext) => name.endsWith(ext))) {
    return 'Profile picture must be a JPEG, PNG or WEBP image'
  }
  if (file.size > MAX_PICTURE_SIZE) {
    return 'Profile picture is too large. Max size is 2 MB.'
  }
  return ''
}
