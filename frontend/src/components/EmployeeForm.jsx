import { useState } from 'react'
import { Alert, Box, Button, CircularProgress, Divider, Grid, InputAdornment, TextField, Typography } from '@mui/material'
import ImagePicker from './ImagePicker'
import { todayString, validateEmployee, validatePicture } from '../utils/employeeValidation'
import { getErrorMessage, getFieldErrors } from '../utils/errorMessage'

const FIELDS = [
  { name: 'first_name', label: 'First name', autoComplete: 'given-name', max: 50 },
  { name: 'last_name', label: 'Last name', autoComplete: 'family-name', max: 50 },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', max: 100 },
  { name: 'position', label: 'Position', max: 100 },
  { name: 'department', label: 'Department', max: 100 },
]

const EMPTY = { first_name: '', last_name: '', email: '', position: '', department: '', salary: '', date_of_joining: '' }

// the add + edit form. onSubmit(values, pictureFile) has to return a promise,
// the parent page decides what happens after it works
function EmployeeForm({ initialValues = EMPTY, currentPictureUrl = null, submitText, submittingText, onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')
  const [saving, setSaving] = useState(false)

  const [picture, setPicture] = useState(null)
  const [preview, setPreview] = useState(null)
  const [pictureError, setPictureError] = useState('')

  const handleChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    if (submitted) setErrors(validateEmployee(next))
  }

  const handlePictureSelect = (file) => {
    if (!file) return
    const problem = validatePicture(file)
    if (problem) {
      // dont keep a bad file
      setPicture(null)
      setPreview(null)
      setPictureError(problem)
      return
    }
    setPictureError('')
    setPicture(file)
    // read it as a data url for the preview
    const reader = new FileReader()
    reader.onload = () => setPreview(reader.result)
    reader.readAsDataURL(file)
  }

  const removePicture = () => {
    setPicture(null)
    setPreview(null)
    setPictureError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitted(true)
    setServerError('')

    const found = validateEmployee(values)
    setErrors(found)
    if (Object.keys(found).length > 0 || pictureError) {
      setServerError('Please fix the highlighted fields.')
      return
    }

    // trim the text before sending
    const clean = {
      first_name: values.first_name.trim(),
      last_name: values.last_name.trim(),
      email: values.email.trim(),
      position: values.position.trim(),
      department: values.department.trim(),
      salary: String(values.salary).trim(),
      date_of_joining: values.date_of_joining,
    }

    setSaving(true)
    try {
      await onSubmit(clean, picture)
    } catch (err) {
      // show backend errors under the right fields
      const fieldErrors = getFieldErrors(err)
      const status = err.response?.status
      if (status === 409) fieldErrors.email = err.response.data?.message || 'Email already exists'
      if (status === 413) fieldErrors.profile_picture = 'Profile picture is too large. Max size is 2 MB.'
      if (fieldErrors.profile_picture) {
        // server didnt like the pic, drop it so they pick another one
        setPicture(null)
        setPreview(null)
        setPictureError(fieldErrors.profile_picture)
        delete fieldErrors.profile_picture
      }
      setErrors(fieldErrors)
      setServerError(getErrorMessage(err))
      setSaving(false)
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      {serverError && (
        <Alert severity="error" sx={{ mb: 2 }} role="alert">
          {serverError}
        </Alert>
      )}

      <Typography variant="subtitle1" component="h2" gutterBottom>
        Profile picture
      </Typography>
      <ImagePicker
        previewUrl={preview || currentPictureUrl}
        fileName={picture?.name || ''}
        error={pictureError}
        onSelect={handlePictureSelect}
        onRemove={removePicture}
        disabled={saving}
        buttonText={currentPictureUrl ? 'Replace picture' : 'Choose picture'}
      />

      <Divider sx={{ my: 3 }} />

      <Typography variant="subtitle1" component="h2" gutterBottom>
        Employee details
      </Typography>
      <Grid container spacing={2}>
        {FIELDS.map((f) => (
          <Grid key={f.name} size={{ xs: 12, sm: 6 }}>
            <TextField
              label={f.label}
              name={f.name}
              type={f.type || 'text'}
              value={values[f.name]}
              onChange={handleChange}
              error={!!errors[f.name]}
              helperText={errors[f.name]}
              autoComplete={f.autoComplete || 'off'}
              slotProps={{ htmlInput: { maxLength: f.max } }}
              disabled={saving}
              required
              fullWidth
            />
          </Grid>
        ))}
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            label="Salary"
            name="salary"
            type="number"
            value={values.salary}
            onChange={handleChange}
            error={!!errors.salary}
            helperText={errors.salary}
            slotProps={{
              input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
              htmlInput: { min: 0.01, max: 10000000, step: 0.01 },
            }}
            disabled={saving}
            required
            fullWidth
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            label="Date of joining"
            name="date_of_joining"
            type="date"
            value={values.date_of_joining}
            onChange={handleChange}
            error={!!errors.date_of_joining}
            helperText={errors.date_of_joining}
            slotProps={{ inputLabel: { shrink: true }, htmlInput: { max: todayString() } }}
            disabled={saving}
            required
            fullWidth
          />
        </Grid>
      </Grid>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 3, flexWrap: 'wrap' }}>
        <Button onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={saving}
          startIcon={saving ? <CircularProgress size={20} color="inherit" /> : null}
        >
          {saving ? submittingText : submitText}
        </Button>
      </Box>
    </Box>
  )
}

export default EmployeeForm
