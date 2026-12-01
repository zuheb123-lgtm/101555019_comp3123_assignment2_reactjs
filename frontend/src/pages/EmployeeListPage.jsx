import { useEffect, useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Alert, Box, Button, CircularProgress, Container, LinearProgress, Paper, Snackbar, Typography } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutlined'
import SearchOffIcon from '@mui/icons-material/SearchOff'
import EmployeeTable from '../components/EmployeeTable'
import ConfirmDialog from '../components/ConfirmDialog'
import SearchBar from '../components/SearchBar'
import { deleteEmployee, getEmployees, searchEmployees } from '../api/employeeApi'
import { getErrorMessage } from '../utils/errorMessage'
import { fullName } from '../utils/format'
import useDebounce from '../utils/useDebounce'

function EmployeeListPage() {
  const queryClient = useQueryClient()
  const [toDelete, setToDelete] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()
  // add/edit pages send a success message over when they come back here
  const [snack, setSnack] = useState(() =>
    location.state?.message ? { severity: 'success', message: location.state.message } : null
  ) // { severity, message }

  // clear that message from history so a refresh doesnt show it again
  useEffect(() => {
    if (location.state?.message) {
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location, navigate])
  const [filters, setFilters] = useState({ department: '', position: '' })

  // only search after they stop typing
  const debounced = useDebounce(filters, 400)
  const department = debounced.department.trim()
  const position = debounced.position.trim()
  const isSearching = department !== '' || position !== ''

  // empty boxes -> normal list, otherwise the backend search api
  const { data: employees = [], isLoading, isFetching, isError, error, refetch } = useQuery({
    queryKey: isSearching ? ['employees', 'search', { department, position }] : ['employees'],
    queryFn: () => (isSearching ? searchEmployees({ department, position }) : getEmployees()),
    // keep showing the old rows while the new search loads (no flashing)
    placeholderData: keepPreviousData,
  })

  const handleFilterChange = (field, value) => setFilters((f) => ({ ...f, [field]: value }))
  const clearSearch = () => setFilters({ department: '', position: '' })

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
  } else if (employees.length === 0 && isSearching) {
    content = (
      <Paper elevation={0} variant="outlined" sx={{ py: 6, px: 2, textAlign: 'center' }} role="status">
        <SearchOffIcon sx={{ fontSize: 56, color: 'text.secondary' }} />
        <Typography variant="h6" gutterBottom>
          No employees match your search
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          Try a different department or position.
        </Typography>
        <Button variant="outlined" onClick={clearSearch}>
          Clear search
        </Button>
      </Paper>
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
    content = (
      <>
        {isSearching && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }} role="status">
            {employees.length} {employees.length === 1 ? 'result' : 'results'} found
          </Typography>
        )}
        <EmployeeTable employees={employees} onDelete={setToDelete} />
      </>
    )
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

      <SearchBar
        department={filters.department}
        position={filters.position}
        onChange={handleFilterChange}
        onClear={clearSearch}
      />

      {/* thin bar while a new search is loading */}
      <Box sx={{ height: 4, mb: 1 }}>{isFetching && !isLoading && <LinearProgress />}</Box>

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
