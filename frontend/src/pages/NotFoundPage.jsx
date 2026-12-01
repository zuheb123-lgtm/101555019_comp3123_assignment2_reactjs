import { Button, Container, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

// any url that doesnt match a route ends up here
function NotFoundPage() {
  return (
    <Container sx={{ py: 6, textAlign: 'center' }}>
      <Typography variant="h3" component="h1" gutterBottom>
        404
      </Typography>
      <Typography variant="h6" gutterBottom>
        Page not found
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        The page you're looking for doesn't exist.
      </Typography>
      <Button variant="contained" component={RouterLink} to="/employees">
        Go to employees
      </Button>
    </Container>
  )
}

export default NotFoundPage
