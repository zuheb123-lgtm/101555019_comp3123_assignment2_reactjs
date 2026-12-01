import axios from 'axios'
import { getToken, clearSession } from '../utils/session'

// backend url from .env (has to be a url the browser can reach)
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// one shared axios instance for the whole app
const axiosClient = axios.create({
  baseURL: API_URL,
  timeout: 15000,
})

// add the token to every request if we have one
axiosClient.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// if the token is bad/expired the backend sends 401 -> log out and go to login.
// the login request itself is skipped (401 there just means wrong password)
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const skip = error.config?.skipAuthRedirect

    if (status === 401 && !skip) {
      clearSession()
      // replace so the back button cant go back to the protected page
      if (window.location.pathname !== '/login') {
        window.location.replace('/login?expired=1')
      }
    }

    return Promise.reject(error)
  }
)

export default axiosClient
