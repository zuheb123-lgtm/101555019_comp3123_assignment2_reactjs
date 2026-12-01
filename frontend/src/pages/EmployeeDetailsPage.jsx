import { Link as RouterLink, useParams } from 'react-router-dom'
import { Box, Button, Chip, CircularProgress, Container, Divider, Grid, Paper, Typography } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import EditIcon from '@mui/icons-material/Edit'
import EmployeeAvatar from '../components/EmployeeAvatar'
import PageError from '../components/PageError'
import useEmployeeQuery from '../api/useEmployeeQuery'
import { formatDate, formatSalary, fullName } from '../utils/format'

// one label + value row
function Detail({ label, value }) {
  return (
    <Grid size={{ xs: 12, sm: 6 }}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body1" sx={{ wordBreak: 'break-word' }}>
        {value}
      </Typography>
    </Grid>
  )
}

function EmployeeDetailsPage() {
  const { id } = useParams()
  const { data: emp, isLoading, isError, error, refetch } = useEmployeeQuery(id)

  let content
  if (isLoading) {
    content = (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, py: 8 }} role="status">
        <CircularProgress />
        <Typography>Loading employee...</Typography>
      </Box>
    )
  } else if (isError) {
    content = <PageError error={error} onRetry={refetch} />
  } else {
    const name = fullName(emp)
    content = (
      <Paper elevation={2} sx={{ p: { xs: 2, sm: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap', mb: 3 }}>
          <EmployeeAvatar employee={emp} size={120} />
          <Box>
            <Typography variant="h4" component="h1">
              {name}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}>
              <Chip label={emp.position} color="primary" variant="outlined" />
              <Chip label={emp.department} variant="outlined" />
            </Box>
          </Box>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          <Detail label="First name" value={emp.first_name} />
          <Detail label="Last name" value={emp.last_name} />
          <Detail label="Email" value={emp.email} />
          <Detail label="Position" value={emp.position} />
          <Detail label="Department" value={emp.department} />
          <Detail label="Salary" value={formatSalary(emp.salary)} />
          <Detail label="Date of joining" value={formatDate(emp.date_of_joining)} />
          <Detail label="Added on" value={formatDate(emp.created_at)} />
          <Detail label="Last updated" value={formatDate(emp.updated_at)} />
          <Detail label="Profile picture" value={emp.profile_picture ? 'Uploaded' : 'No picture'} />
        </Grid>

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 4, flexWrap: 'wrap' }}>
          <Button component={RouterLink} to="/employees" startIcon={<ArrowBackIcon />}>
            Back to list
          </Button>
          <Button variant="contained" component={RouterLink} to={`/employees/${emp._id}/edit`} startIcon={<EditIcon />}>
            Edit
          </Button>
        </Box>
      </Paper>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {content}
    </Container>
  )
}

export default EmployeeDetailsPage
