import { useQuery } from '@tanstack/react-query'
import { getEmployee } from './employeeApi'

// loads one employee, used by the details + edit pages
export default function useEmployeeQuery(id) {
  return useQuery({
    queryKey: ['employees', 'one', id],
    queryFn: () => getEmployee(id),
  })
}
