import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../context/useAuth'

// only logged in users get through, everyone else goes to /login
function ProtectedRoute() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  return <Outlet />
}

export default ProtectedRoute
