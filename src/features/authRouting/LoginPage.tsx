import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Alert,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { PageLoader } from '@/shared/ui/PageLoader'
import { useAuth } from './useAuth'

type LocationState = {
  from?: {
    pathname: string
  }
}

const TEXT = {
  fallbackError: 'Не удалось войти. Попробуйте ещё раз позже.',
  loader: 'Загружаем данные профиля...',
  title: 'Вход',
  emailLabel: 'Электронная почта',
  passwordLabel: 'Пароль',
  passwordPlaceholder: 'Введите пароль',
  signing: 'Входим...',
  signIn: 'Войти',
}

export const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { login, isLoading } = useAuth()

  const from = (location.state as LocationState | null)?.from?.pathname ?? '/profile'

  const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value)
  }

  const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const normalizedEmail = email.trim()
    if (!normalizedEmail || !password.trim()) {
      return
    }

    setError(null)
    setIsSubmitting(true)

    try {
      await login({ email: normalizedEmail, password })
      navigate(from, { replace: true })
    } catch (loginError) {
      const message = loginError instanceof Error ? loginError.message : TEXT.fallbackError
      setError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const isHydrating = isLoading && !isSubmitting
  const isSubmitDisabled = !email.trim() || !password.trim() || isSubmitting || isLoading

  if (isHydrating) {
    return <PageLoader message={TEXT.loader} />
  }

  return (
    <Container
      maxWidth="xs"
      sx={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: { xs: 6, md: 10 },
      }}
    >
      <Paper
        component="form"
        elevation={6}
        onSubmit={handleSubmit}
        sx={{
          width: '100%',
          p: { xs: 4, md: 5 },
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <Stack spacing={3}>
          <Typography component="h1" variant="h5" align="center">
            {TEXT.title}
          </Typography>

          <Stack spacing={2}>
            <TextField
              label={TEXT.emailLabel}
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="name@example.com"
              required
              fullWidth
              autoComplete="email"
              disabled={isSubmitting || isLoading}
            />
            <TextField
              label={TEXT.passwordLabel}
              type="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder={TEXT.passwordPlaceholder}
              required
              fullWidth
              autoComplete="current-password"
              disabled={isSubmitting || isLoading}
            />
          </Stack>

          {error ? (
            <Alert severity="error" variant="outlined">
              {error}
            </Alert>
          ) : null}

          <Button type="submit" variant="contained" size="large" disabled={isSubmitDisabled} fullWidth>
            {isSubmitting ? TEXT.signing : TEXT.signIn}
          </Button>
        </Stack>
      </Paper>
    </Container>
  )
}
