import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { Container, Paper, Typography } from '@mui/material'
import EmployeeForm from '../components/EmployeeForm'
import { createEmployee, toFormData } from '../api/employeeApi'

function AddEmployeePage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  // sends FormData (fields + optional picture). errors are shown by the form
  const handleSubmit = async (values, picture) => {
    const employee = await createEmployee(toFormData(values, picture))
    await queryClient.invalidateQueries({ queryKey: ['employees'] })
    navigate('/employees', {
      state: { message: `${employee.first_name} ${employee.last_name} was added.` },
    })
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={2} sx={{ p: { xs: 2, sm: 4 } }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Add Employee
        </Typography>
        <EmployeeForm
          submitText="Add Employee"
          submittingText="Saving..."
          onSubmit={handleSubmit}
          onCancel={() => navigate('/employees')}
        />
      </Paper>
    </Container>
  )
}

export default AddEmployeePage
