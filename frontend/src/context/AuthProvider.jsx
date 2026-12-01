import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import AuthContext from './authContext'
import { getToken, getUser, saveSession, clearSession } from '../utils/session'

// keeps track of who is logged in. starts from localStorage so a refresh doesnt log you out
function AuthProvider({ children }) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [token, setToken] = useState(() => getToken())
  const [user, setUser] = useState(() => getUser())

  const login = useCallback((newToken, newUser) => {
    saveSession(newToken, newUser)
    setToken(newToken)
    setUser(newUser)
  }, [])

  const logout = useCallback(() => {
    clearSession()
    // forget any cached employees so the next user cant see them
    queryClient.clear()
    setToken(null)
    setUser(null)
    // replace so pressing back doesnt go to the page we were on
    navigate('/login', { replace: true })
  }, [navigate, queryClient])

  const value = useMemo(
    () => ({ token, user, isAuthenticated: !!token, login, logout }),
    [token, user, login, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
