import { Container, Typography } from '@mui/material'
import { useParams } from 'react-router-dom'

// placeholder, the real page comes in part 13
function EditEmployeePage() {
  const { id } = useParams()
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Edit Employee
      </Typography>
      <Typography color="text.secondary">Employee id: {id}</Typography>
    </Container>
  )
}

export default EditEmployeePage
