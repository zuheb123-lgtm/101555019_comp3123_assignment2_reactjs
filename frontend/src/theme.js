import { createTheme, responsiveFontSizes } from '@mui/material'

// one theme for the whole app so colors and spacing stay the same everywhere
let theme = createTheme({
  palette: {
    primary: { main: '#1565c0' },
    secondary: { main: '#00897b' },
    background: { default: '#f4f6f8' },
  },
  shape: { borderRadius: 10 },
  typography: {
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    // bold table headers
    MuiTableCell: {
      styleOverrides: {
        head: { fontWeight: 700, backgroundColor: '#eef2f7' },
      },
    },
  },
})

// headings get a bit smaller on phones
theme = responsiveFontSizes(theme)

export default theme
