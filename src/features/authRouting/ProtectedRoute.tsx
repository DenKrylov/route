import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { PageLoader } from '@/shared/ui/PageLoader'
import { useAuth } from './useAuth'

type ProtectedRouteProps = {
  redirectTo?: string
}

export const ProtectedRoute = ({ redirectTo = '/login' }: ProtectedRouteProps) => {
  const { user, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return <PageLoader message="Проверяем доступ..." />
  }

  if (!user) {
    return <Navigate replace to={redirectTo} state={{ from: location }} />
  }

  return <Outlet />
}
