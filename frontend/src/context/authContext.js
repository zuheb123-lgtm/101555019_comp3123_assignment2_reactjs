import { createContext } from 'react'

// holds { token, user, isAuthenticated, login, logout }
const AuthContext = createContext(null)

export default AuthContext
