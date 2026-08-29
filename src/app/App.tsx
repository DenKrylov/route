import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import { AppRouter, AuthProvider } from '@/features/authRouting'

const theme = createTheme({
  palette: {
    mode: 'light',
  },
})

export const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </ThemeProvider>
  )
}
