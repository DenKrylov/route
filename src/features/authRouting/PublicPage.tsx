import { Container, Paper, Stack, Typography } from '@mui/material'

const TEXT = {
  title: 'Публичная страница',
  description: 'Эту страницу видят все пользователи. Авторизуйтесь, чтобы открыть доступ к профилю.',
}

export const PublicPage = () => {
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
      <Paper elevation={2} sx={{ p: { xs: 4, md: 5 } }}>
        <Stack spacing={2}>
          <Typography component="h1" variant="h5">
            {TEXT.title}
          </Typography>
          <Typography variant="body1">{TEXT.description}</Typography>
        </Stack>
      </Paper>
    </Container>
  )
}
