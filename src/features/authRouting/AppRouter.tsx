import { BrowserRouter, Link as RouterLink, Navigate, Route, Routes } from 'react-router-dom'
import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material'
import { useAuth } from './useAuth'
import { PublicPage } from './PublicPage'
import { LoginPage } from './LoginPage'
import { ProtectedRoute } from './ProtectedRoute'
import { ProfilePage } from './ProfilePage'

const NAVIGATION = {
  home: 'Главная',
  profile: 'Профиль',
  login: 'Войти',
  switchAccount: 'Сменить аккаунт',
  youSignedInAs: 'Вы вошли как ',
}

const Layout = () => {
  const { user } = useAuth()

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky" elevation={0}>
        <Toolbar sx={{ gap: 2 }}>
          <Button component={RouterLink} to="/" color="inherit">
            {NAVIGATION.home}
          </Button>
          <Button component={RouterLink} to="/profile" color="inherit">
            {NAVIGATION.profile}
          </Button>
          <Box sx={{ flexGrow: 1 }} />
          {user ? (
            <Typography variant="body2" sx={{ mr: 2 }}>
              {NAVIGATION.youSignedInAs}
              {user.name}
            </Typography>
          ) : null}
          <Button component={RouterLink} to="/login" color="inherit" variant="outlined">
            {user ? NAVIGATION.switchAccount : NAVIGATION.login}
          </Button>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
        <Routes>
          <Route index element={<PublicPage />} />
          <Route path="public" element={<PublicPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="profile" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Box>
    </Box>
  )
}

export const AppRouter = () => (
  <BrowserRouter>
    <Layout />
  </BrowserRouter>
)
