import { useRef } from 'react'
import { Avatar, Box, Button, FormHelperText, Typography } from '@mui/material'
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera'
import PersonIcon from '@mui/icons-material/Person'
import { PICTURE_ACCEPT } from '../utils/employeeValidation'

// picture chooser with a preview. the real <input type=file> is hidden,
// the button clicks it so it still works with the keyboard
function ImagePicker({ previewUrl, fileName, error, onSelect, onRemove, disabled, buttonText = 'Choose picture' }) {
  const inputRef = useRef(null)

  const handleChange = (e) => {
    const file = e.target.files?.[0]
    onSelect(file || null)
    // reset so picking the same file again still fires onChange
    e.target.value = ''
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
      <Avatar
        src={previewUrl || undefined}
        alt={previewUrl ? 'Profile picture preview' : undefined}
        sx={{ width: 96, height: 96, bgcolor: 'grey.300' }}
      >
        <PersonIcon sx={{ fontSize: 56 }} />
      </Avatar>

      <Box>
        <input
          ref={inputRef}
          id="profile_picture"
          name="profile_picture"
          type="file"
          accept={PICTURE_ACCEPT}
          hidden
          onChange={handleChange}
        />
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            startIcon={<PhotoCameraIcon />}
            onClick={() => inputRef.current?.click()}
            disabled={disabled}
            aria-describedby="picture-help"
          >
            {buttonText}
          </Button>
          {(fileName || error) && (
            <Button color="inherit" onClick={onRemove} disabled={disabled}>
              Remove
            </Button>
          )}
        </Box>
        {fileName && (
          <Typography variant="body2" sx={{ mt: 1 }}>
            Selected: {fileName}
          </Typography>
        )}
        <FormHelperText id="picture-help" error={!!error} role={error ? 'alert' : undefined}>
          {error || 'Optional. JPEG, PNG or WEBP, max 2 MB.'}
        </FormHelperText>
      </Box>
    </Box>
  )
}

export default ImagePicker
