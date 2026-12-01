import { Avatar } from '@mui/material'
import { getPictureUrl } from '../api/employeeApi'
import { fullName } from '../utils/format'

// shows the profile pic, or the initials if there's no pic (or it fails to load)
function EmployeeAvatar({ employee, size = 40 }) {
  const name = fullName(employee)
  const initials = `${employee?.first_name?.[0] || ''}${employee?.last_name?.[0] || ''}`.toUpperCase()
  const src = getPictureUrl(employee?.profile_picture)

  return (
    <Avatar
      src={src || undefined}
      alt={src ? `Photo of ${name}` : undefined}
      sx={{ width: size, height: size, bgcolor: 'primary.light', fontSize: size * 0.4 }}
    >
      {initials || '?'}
    </Avatar>
  )
}

export default EmployeeAvatar
