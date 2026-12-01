import { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { Alert, Box, Button, CircularProgress, Container, Link, Paper, TextField, Typography } from '@mui/material'
import { signup } from '../api/authApi'
import { validateSignup } from '../utils/authValidation'
import { getErrorMessage, getFieldErrors } from '../utils/errorMessage'

function SignupPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ username: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  const mutation = useMutation({
    mutationFn: signup,
    onSuccess: (data) => {
      // backend doesnt give a token on signup, so send them to login
      navigate('/login', { replace: true, state: { signedUpAs: data.user.username } })
    },
    onError: (error) => {
      const fieldErrors = getFieldErrors(error)
      // 409 "Username already exists" / "Email already exists" -> show it on that field too
      if (error.response?.status === 409) {
        const msg = error.response.data?.message || ''
        if (msg.startsWith('Username')) fieldErrors.username = msg
        if (msg.startsWith('Email')) fieldErrors.email = msg
      }
      setErrors(fieldErrors)
      setServerError(getErrorMessage(error))
    },
  })

  const handleChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    if (submitted) setErrors(validateSignup(next))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setServerError('')

    const found = validateSignup(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    mutation.mutate({
      username: values.username.trim(),
      email: values.email.trim(),
      password: values.password,
    })
  }

  const loading = mutation.isPending

  return (
    <Container maxWidth="xs" sx={{ py: 6 }}>
      <Paper elevation={3} sx={{ p: { xs: 3, sm: 4 } }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Sign Up
        </Typography>

        {serverError && (
          <Alert severity="error" sx={{ mb: 2 }} role="alert">
            {serverError}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            label="Username"
            name="username"
            value={values.username}
            onChange={handleChange}
            error={!!errors.username}
            helperText={errors.username || '3-30 characters: letters, numbers, . _ -'}
            autoComplete="username"
            autoFocus
            required
            fullWidth
            margin="normal"
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
            autoComplete="email"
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
            helperText={errors.password || '8-64 characters with an uppercase, a lowercase and a number'}
            autoComplete="new-password"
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
            {loading ? 'Creating account...' : 'Sign Up'}
          </Button>
        </Box>

        <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
          Already have an account?{' '}
          <Link component={RouterLink} to="/login">
            Login
          </Link>
        </Typography>
      </Paper>
    </Container>
  )
}

export default SignupPage
