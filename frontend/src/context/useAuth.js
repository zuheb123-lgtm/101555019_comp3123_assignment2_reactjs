import { useContext } from 'react'
import AuthContext from './authContext'

// small hook so components can do const { user, logout } = useAuth()
export default function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth has to be used inside AuthProvider')
  }
  return ctx
}
