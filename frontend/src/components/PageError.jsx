import { Box, Button, Paper, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import LockIcon from '@mui/icons-material/Lock'
import SearchOffIcon from '@mui/icons-material/SearchOff'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlined'
import { getErrorMessage } from '../utils/errorMessage'

// nice error box for when one employee can't be loaded
// (like typing someone else's employee id in the url)
function PageError({ error, onRetry }) {
  const status = error?.response?.status
  let icon = <ErrorOutlineIcon sx={{ fontSize: 56 }} color="error" />
  let title = 'Something went wrong'
  let message = getErrorMessage(error)
  let canRetry = true

  if (status === 403) {
    icon = <LockIcon sx={{ fontSize: 56 }} color="warning" />
    title = 'Access denied'
    message = "This employee belongs to another user, so you can't view or change it."
    canRetry = false
  } else if (status === 404 || status === 400) {
    // 400 = the id in the url isn't even a valid id
    icon = <SearchOffIcon sx={{ fontSize: 56 }} color="action" />
    title = 'Employee not found'
    message = "This employee doesn't exist. It may have been deleted or the link is wrong."
    canRetry = false
  }

  return (
    <Paper variant="outlined" sx={{ py: 6, px: 2, textAlign: 'center' }} role="alert">
      {icon}
      <Typography variant="h5" component="h1" gutterBottom>
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {message}
      </Typography>
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
        {canRetry && onRetry && (
          <Button variant="outlined" onClick={onRetry}>
            Try again
          </Button>
        )}
        <Button variant="contained" component={RouterLink} to="/employees">
          Back to employees
        </Button>
      </Box>
    </Paper>
  )
}

export default PageError
