import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Loader from './Loader.jsx'

export default function GuestRoute() {
  const { user, loading } = useAuth()
  if (loading) return <Loader />
  return user ? <Navigate to="/" replace /> : <Outlet />
}
