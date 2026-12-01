import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Alert, Box, Button, CircularProgress, Container, Paper, Snackbar, Typography } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutlined'
import EmployeeTable from '../components/EmployeeTable'
import ConfirmDialog from '../components/ConfirmDialog'
import { deleteEmployee, getEmployees } from '../api/employeeApi'
import { getErrorMessage } from '../utils/errorMessage'
import { fullName } from '../utils/format'

function EmployeeListPage() {
  const queryClient = useQueryClient()
  const [toDelete, setToDelete] = useState(null)
  const [snack, setSnack] = useState(null) // { severity, message }

  const { data: employees = [], isLoading, isError, error, refetch } = useQuery({
    queryKey: ['employees'],
    queryFn: getEmployees,
  })

  const deleteMutation = useMutation({
    mutationFn: (emp) => deleteEmployee(emp._id),
    onSuccess: (_data, emp) => {
      setSnack({ severity: 'success', message: `${fullName(emp)} was deleted.` })
      setToDelete(null)
    },
    onError: (err) => {
      setSnack({ severity: 'error', message: getErrorMessage(err) })
      setToDelete(null)
    },
    // refresh the list either way (if it was already gone it'll disappear too)
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['employees'] }),
  })

  let content
  if (isLoading) {
    content = (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, py: 8 }} role="status">
        <CircularProgress />
        <Typography>Loading employees...</Typography>
      </Box>
    )
  } else if (isError) {
    content = (
      <Alert
        severity="error"
        action={<Button color="inherit" size="small" onClick={() => refetch()}>Try again</Button>}
      >
        {getErrorMessage(error)}
      </Alert>
    )
  } else if (employees.length === 0) {
    content = (
      <Paper elevation={0} variant="outlined" sx={{ py: 6, px: 2, textAlign: 'center' }}>
        <PeopleOutlineIcon sx={{ fontSize: 56, color: 'text.secondary' }} />
        <Typography variant="h6" gutterBottom>
          No employees yet
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          Add your first employee to get started.
        </Typography>
        <Button variant="contained" component={RouterLink} to="/employees/add" startIcon={<AddIcon />}>
          Add Employee
        </Button>
      </Paper>
    )
  } else {
    content = <EmployeeTable employees={employees} onDelete={setToDelete} />
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 3 }}>
        <Typography variant="h4" component="h1">
          Employees
        </Typography>
        <Button variant="contained" component={RouterLink} to="/employees/add" startIcon={<AddIcon />}>
          Add Employee
        </Button>
      </Box>

      {content}

      <ConfirmDialog
        open={!!toDelete}
        title="Delete employee?"
        message={toDelete ? `Are you sure you want to delete ${fullName(toDelete)}? This can't be undone.` : ''}
        loading={deleteMutation.isPending}
        onCancel={() => setToDelete(null)}
        onConfirm={() => deleteMutation.mutate(toDelete)}
      />

      <Snackbar
        open={!!snack}
        autoHideDuration={4000}
        onClose={() => setSnack(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {snack ? (
          <Alert severity={snack.severity} variant="filled" onClose={() => setSnack(null)} sx={{ width: '100%' }}>
            {snack.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </Container>
  )
}

export default EmployeeListPage
