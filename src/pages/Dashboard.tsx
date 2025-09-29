import { useAuth } from '../hooks/useAuth'
import { AdminDashboard } from './AdminDashboard'
import { UserDashboard } from './UserDashboard'

export function Dashboard () {
  const { userRole, isLoading } = useAuth()

  console.log('Dashboard router - userRole:', userRole)

  if (isLoading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-slate-900 flex items-center justify-center'>
        <div className='text-white text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4' />
          <p className='text-lg'>Determinando tipo de usuario...</p>
        </div>
      </div>
    )
  }

  if (userRole === 'admin') {
    return <AdminDashboard />
  }

  return <UserDashboard />
}
