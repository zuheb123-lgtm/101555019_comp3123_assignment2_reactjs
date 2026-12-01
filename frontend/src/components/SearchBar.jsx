import { Box, Button, InputAdornment, Paper, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import ClearIcon from '@mui/icons-material/Clear'

// department + position search boxes with a clear button
function SearchBar({ department, position, onChange, onClear }) {
  const hasText = department.trim() !== '' || position.trim() !== ''
  const searchIcon = {
    input: {
      startAdornment: (
        <InputAdornment position="start">
          <SearchIcon fontSize="small" />
        </InputAdornment>
      ),
    },
    // same max length as the backend (100)
    htmlInput: { maxLength: 100 },
  }

  return (
    <Paper
      component="form"
      role="search"
      aria-label="Search employees"
      elevation={1}
      onSubmit={(e) => e.preventDefault()}
      sx={{ p: 2, mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}
    >
      <TextField
        label="Department"
        name="department"
        value={department}
        onChange={(e) => onChange('department', e.target.value)}
        size="small"
        placeholder="e.g. Engineering"
        slotProps={searchIcon}
        sx={{ flex: '1 1 200px' }}
      />
      <TextField
        label="Position"
        name="position"
        value={position}
        onChange={(e) => onChange('position', e.target.value)}
        size="small"
        placeholder="e.g. Developer"
        slotProps={searchIcon}
        sx={{ flex: '1 1 200px' }}
      />
      <Box>
        <Button variant="outlined" onClick={onClear} disabled={!hasText} startIcon={<ClearIcon />}>
          Clear
        </Button>
      </Box>
    </Paper>
  )
}

export default SearchBar
