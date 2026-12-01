import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../context/useAuth'

// login + signup pages, if you're already logged in just go to the list
function PublicOnlyRoute() {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/employees" replace />
  }
  return <Outlet />
}

export default PublicOnlyRoute
