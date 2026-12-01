import { Box, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import VisibilityIcon from '@mui/icons-material/Visibility'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import EmployeeAvatar from './EmployeeAvatar'
import { formatDate, formatSalary, fullName } from '../utils/format'

// the employee table, used by the list page (and search results)
function EmployeeTable({ employees, onDelete }) {
  return (
    <TableContainer component={Paper} elevation={2}>
      <Table aria-label="Employees table">
        <TableHead>
          <TableRow>
            <TableCell>Picture</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Position</TableCell>
            <TableCell>Department</TableCell>
            <TableCell align="right">Salary</TableCell>
            <TableCell>Date Joined</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {employees.map((emp) => {
            const name = fullName(emp)
            return (
              <TableRow key={emp._id} hover>
                <TableCell>
                  <EmployeeAvatar employee={emp} />
                </TableCell>
                <TableCell>
                  <Typography fontWeight={500}>{name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {emp.email}
                  </Typography>
                </TableCell>
                <TableCell>{emp.position}</TableCell>
                <TableCell>{emp.department}</TableCell>
                <TableCell align="right">{formatSalary(emp.salary)}</TableCell>
                <TableCell>{formatDate(emp.date_of_joining)}</TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                    <Tooltip title="View">
                      <IconButton component={RouterLink} to={`/employees/${emp._id}`} aria-label={`View ${name}`} color="primary">
                        <VisibilityIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Update">
                      <IconButton component={RouterLink} to={`/employees/${emp._id}/edit`} aria-label={`Update ${name}`} color="secondary">
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton onClick={() => onDelete(emp)} aria-label={`Delete ${name}`} color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default EmployeeTable
