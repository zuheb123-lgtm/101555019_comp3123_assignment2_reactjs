import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { Alert, Box, Button, CircularProgress, Container, Link, Paper, TextField, Typography } from '@mui/material'
import { login as loginRequest } from '../api/authApi'
import useAuth from '../context/useAuth'
import { validateLogin } from '../utils/authValidation'
import { getErrorMessage, getFieldErrors } from '../utils/errorMessage'

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const { login } = useAuth()

  // signup page sends the new username over so the user doesnt have to retype it
  const signedUpAs = location.state?.signedUpAs || ''
  const [values, setValues] = useState({ identifier: signedUpAs, password: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  const sessionExpired = searchParams.get('expired') === '1'

  const mutation = useMutation({
    mutationFn: loginRequest,
    onSuccess: ({ token, user }) => {
      login(token, user)
      navigate('/employees', { replace: true })
    },
    onError: (error) => {
      // backend field errors map to "username"/"email", ours is one box
      const fieldErrors = getFieldErrors(error)
      const idError = fieldErrors.username || fieldErrors.email
      setErrors({
        ...(idError ? { identifier: idError } : {}),
        ...(fieldErrors.password ? { password: fieldErrors.password } : {}),
      })
      setServerError(getErrorMessage(error))
    },
  })

  const handleChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    // after the first submit, re-check as they type
    if (submitted) setErrors(validateLogin(next))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setServerError('')

    const found = validateLogin(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    mutation.mutate({ identifier: values.identifier, password: values.password })
  }

  const loading = mutation.isPending

  return (
    <Container maxWidth="xs" sx={{ py: 6 }}>
      <Paper elevation={3} sx={{ p: { xs: 3, sm: 4 } }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Login
        </Typography>

        {sessionExpired && !serverError && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            Your session has expired. Please log in again.
          </Alert>
        )}
        {signedUpAs && !serverError && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Account created! You can log in now.
          </Alert>
        )}
        {serverError && (
          <Alert severity="error" sx={{ mb: 2 }} role="alert">
            {serverError}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            label="Username or email"
            name="identifier"
            value={values.identifier}
            onChange={handleChange}
            error={!!errors.identifier}
            helperText={errors.identifier}
            autoComplete="username"
            autoFocus
            required
            fullWidth
            margin="normal"
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange}
            error={!!errors.password}
            helperText={errors.password}
            autoComplete="current-password"
            required
            fullWidth
            margin="normal"
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={loading}
            sx={{ mt: 2 }}
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
          >
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </Box>

        <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
          Don't have an account?{' '}
          <Link component={RouterLink} to="/signup">
            Sign up
          </Link>
        </Typography>
      </Paper>
    </Container>
  )
}

export default LoginPage
