import axiosClient, { API_URL } from './axiosClient'

const BASE = '/api/v1/emp/employees'

// GET all of my employees
export async function getEmployees() {
  const res = await axiosClient.get(BASE)
  return res.data.employees
}

// GET one employee by id
export async function getEmployee(id) {
  const res = await axiosClient.get(`${BASE}/${id}`)
  return res.data.employee
}

// GET search, only sends the filters that have text
export async function searchEmployees({ department, position }) {
  const params = {}
  if (department && department.trim()) params.department = department.trim()
  if (position && position.trim()) params.position = position.trim()

  const res = await axiosClient.get(`${BASE}/search`, { params })
  return res.data.employees
}

// builds the multipart body (text fields + optional picture)
export function toFormData(fields, pictureFile) {
  const formData = new FormData()
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, value)
    }
  })
  if (pictureFile) {
    formData.append('profile_picture', pictureFile)
  }
  return formData
}

// POST create (FormData so a picture can go with it)
// axios sets the multipart content-type + boundary by itself
export async function createEmployee(formData) {
  const res = await axiosClient.post(BASE, formData)
  return res.data.employee
}

// PUT update
export async function updateEmployee(id, formData) {
  const res = await axiosClient.put(`${BASE}/${id}`, formData)
  return res.data.employee
}

// DELETE uses ?eid= like the backend wants
export async function deleteEmployee(id) {
  await axiosClient.delete(BASE, { params: { eid: id } })
}

// full url for a picture path like /uploads/abc.png (null if no pic)
export function getPictureUrl(picturePath) {
  return picturePath ? `${API_URL}${picturePath}` : null
}
