import { useNavigate, useParams } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { Box, CircularProgress, Container, Paper, Typography } from '@mui/material'
import EmployeeForm from '../components/EmployeeForm'
import PageError from '../components/PageError'
import useEmployeeQuery from '../api/useEmployeeQuery'
import { getPictureUrl, toFormData, updateEmployee } from '../api/employeeApi'

// db values -> form values (date input wants YYYY-MM-DD, inputs want strings)
function toFormValues(emp) {
  return {
    first_name: emp.first_name || '',
    last_name: emp.last_name || '',
    email: emp.email || '',
    position: emp.position || '',
    department: emp.department || '',
    salary: emp.salary != null ? String(emp.salary) : '',
    date_of_joining: emp.date_of_joining ? emp.date_of_joining.slice(0, 10) : '',
  }
}

function EditEmployeePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { data: emp, isLoading, isError, error, refetch } = useEmployeeQuery(id)

  // PUT with FormData, new picture is optional (backend deletes the old file)
  const handleSubmit = async (values, picture) => {
    const updated = await updateEmployee(id, toFormData(values, picture))
    await queryClient.invalidateQueries({ queryKey: ['employees'] })
    navigate('/employees', {
      state: { message: `${updated.first_name} ${updated.last_name} was updated.` },
    })
  }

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
    content = (
      <Paper elevation={2} sx={{ p: { xs: 2, sm: 4 } }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Edit Employee
        </Typography>
        <EmployeeForm
          key={emp._id}
          initialValues={toFormValues(emp)}
          currentPictureUrl={getPictureUrl(emp.profile_picture)}
          submitText="Save Changes"
          submittingText="Saving..."
          onSubmit={handleSubmit}
          onCancel={() => navigate(`/employees/${id}`)}
        />
      </Paper>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {content}
    </Container>
  )
}

export default EditEmployeePage
