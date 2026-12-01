import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import LogoutIcon from '@mui/icons-material/Logout'
import useAuth from '../context/useAuth'

// top bar, shows different buttons if you're logged in or not
function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <AppBar position="static">
      <Toolbar sx={{ gap: 1, flexWrap: 'wrap' }}>
        <Typography
          variant="h6"
          component={RouterLink}
          to={isAuthenticated ? '/employees' : '/login'}
          sx={{ color: 'inherit', textDecoration: 'none', flexGrow: 1 }}
        >
          Employee Management App
        </Typography>

        {isAuthenticated ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button color="inherit" component={RouterLink} to="/employees">
              Employees
            </Button>
            {user?.username && (
              <Typography variant="body2" sx={{ mx: 1, display: { xs: 'none', sm: 'block' } }}>
                Hi, {user.username}
              </Typography>
            )}
            <Button color="inherit" onClick={logout} startIcon={<LogoutIcon />}>
              Logout
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button color="inherit" component={RouterLink} to="/login">
              Login
            </Button>
            <Button color="inherit" component={RouterLink} to="/signup">
              Sign Up
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
