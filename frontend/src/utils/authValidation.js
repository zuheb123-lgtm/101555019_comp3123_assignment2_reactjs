// client side checks, same rules as the backend (a1 userValidators.js)
// the backend still checks everything again, this is just so users get errors faster

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const USERNAME_REGEX = /^[a-zA-Z0-9_.-]+$/

export function validateSignup({ username, email, password }) {
  const errors = {}
  const name = username.trim()
  const mail = email.trim()

  if (!name) errors.username = 'Username is required'
  else if (name.length < 3 || name.length > 30) errors.username = 'Username must be between 3 and 30 characters'
  else if (!USERNAME_REGEX.test(name)) errors.username = 'Username can only contain letters, numbers, dots, underscores and hyphens'

  if (!mail) errors.email = 'Email is required'
  else if (!EMAIL_REGEX.test(mail)) errors.email = 'Email must be a valid email address'
  else if (mail.length > 100) errors.email = 'Email must be at most 100 characters'

  if (!password) errors.password = 'Password is required'
  else if (password.length < 8 || password.length > 64) errors.password = 'Password must be between 8 and 64 characters'
  else if (!/[A-Z]/.test(password)) errors.password = 'Password must contain at least one uppercase letter'
  else if (!/[a-z]/.test(password)) errors.password = 'Password must contain at least one lowercase letter'
  else if (!/[0-9]/.test(password)) errors.password = 'Password must contain at least one number'

  return errors
}

export function validateLogin({ identifier, password }) {
  const errors = {}
  const value = identifier.trim()

  if (!value) errors.identifier = 'Username or email is required'
  else if (value.includes('@')) {
    if (!EMAIL_REGEX.test(value)) errors.identifier = 'Email must be a valid email address'
  } else if (value.length > 30) {
    errors.identifier = 'Username must be at most 30 characters'
  }

  if (!password) errors.password = 'Password is required'
  else if (password.length > 64) errors.password = 'Password must be at most 64 characters'

  return errors
}
