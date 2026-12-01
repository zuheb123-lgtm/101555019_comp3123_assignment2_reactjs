import axiosClient from './axiosClient'

// POST /api/v1/user/signup -> 201
export async function signup({ username, email, password }) {
  const res = await axiosClient.post('/api/v1/user/signup', { username, email, password })
  return res.data
}

// POST /api/v1/user/login -> 200 with token + user
// the user can type a username or an email in the same box
export async function login({ identifier, password }) {
  const value = identifier.trim()
  const body = value.includes('@')
    ? { email: value, password }
    : { username: value, password }

  // skipAuthRedirect: a 401 here is just wrong login info, not an expired session
  const res = await axiosClient.post('/api/v1/user/login', body, { skipAuthRedirect: true })
  return { token: res.data.token, user: res.data.user }
}
