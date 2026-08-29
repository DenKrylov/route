import { Box, CircularProgress, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'

type PageLoaderProps = {
  message?: ReactNode
}

export const PageLoader = ({ message }: PageLoaderProps) => {
  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 64px)',
        display: 'grid',
        placeItems: 'center',
        py: { xs: 6, md: 10 },
        px: 2,
      }}
    >
      <Stack spacing={3} alignItems="center">
        <CircularProgress size={48} />
        {message ? (
          <Typography variant="body1" align="center">
            {message}
          </Typography>
        ) : null}
      </Stack>
    </Box>
  )
}
