import { useCallback } from 'react'
import { Button, Container, Paper, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { PageLoader } from '@/shared/ui/PageLoader'
import { useAuth } from './useAuth'

const TEXT = {
  loader: 'Загружаем профиль...',
  title: 'Профиль',
  name: 'Имя: ',
  logout: 'Выйти',
}

export const ProfilePage = () => {
  const { user, logout, isLoading } = useAuth()
  const navigate = useNavigate()

  const handleLogout = useCallback(() => {
    logout()
    navigate('/login', { replace: true })
  }, [logout, navigate])

  if (isLoading) {
    return <PageLoader message={TEXT.loader} />
  }

  if (!user) {
    return null
  }

  return (
    <Container
      maxWidth="sm"
      sx={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: { xs: 6, md: 10 },
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: '100%',
          p: { xs: 4, md: 5 },
        }}
      >
        <Stack spacing={2}>
          <Typography component="h1" variant="h5">
            {TEXT.title}
          </Typography>
          <Typography variant="body1">
            {TEXT.name}
            {user.name}
          </Typography>
          <Typography variant="body1">Email: {user.email}</Typography>
          <Button type="button" variant="outlined" onClick={handleLogout} sx={{ mt: 2, alignSelf: 'flex-start' }}>
            {TEXT.logout}
          </Button>
        </Stack>
      </Paper>
    </Container>
  )
}
