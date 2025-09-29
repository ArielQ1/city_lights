import { useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

export function AdminDashboard () {
  const { user, isLoading, logout, isAuthenticated, userRole } = useAuth()
  const navigate = useNavigate()

  console.log('AdminDashboard rendered:', { user, isLoading, isAuthenticated, userRole })

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      console.log('User not authenticated, redirecting to login')
      navigate('/login')
    }
  }, [isLoading, isAuthenticated, navigate])

  useEffect(() => {
    if (!isLoading && isAuthenticated && userRole !== 'admin') {
      console.log('User is not admin, redirecting to user dashboard')
      navigate('/user-dashboard')
    }
  }, [isLoading, isAuthenticated, userRole, navigate])

  if (isLoading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-slate-900 flex items-center justify-center'>
        <div className='text-white text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4' />
          <p className='text-lg'>Cargando panel de administración...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return null
  }

  const handleAdminUsers = () => {
    navigate('/user-management')
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-purple-900 relative overflow-hidden'>
      <div className='absolute inset-0'>
        <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-br from-red-900/20 via-purple-900/20 to-pink-900/20' />
        <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-red-500/5 to-purple-500/5 rounded-full blur-3xl animate-pulse' />
        <div className='absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-pink-500/5 to-red-500/5 rounded-full blur-3xl animate-pulse delay-1000' />
      </div>

      <header className='relative z-10 bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-2xl'>
        <div className='container mx-auto px-6 py-6'>
          <div className='flex justify-between items-center'>
            <div className='flex items-center space-x-4'>
              <div className='relative'>
                <div className='w-14 h-14 bg-gradient-to-br from-red-500 via-pink-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl'>
                  <span className='text-xl font-bold text-white'>CL</span>
                </div>
                <div className='absolute -inset-1 bg-gradient-to-r from-red-500 to-purple-600 rounded-2xl blur opacity-20 animate-pulse' />
              </div>
              <div>
                <h1 className='text-2xl font-bold bg-gradient-to-r from-red-400 via-pink-500 to-purple-600 bg-clip-text text-transparent'>
                  City Lights - Panel Admin
                </h1>
              </div>
            </div>

            <div className='flex items-center space-x-6'>
              <div className='bg-gradient-to-r from-red-500 to-purple-600 px-6 py-2 rounded-xl shadow-lg'>
                <div className='flex items-center space-x-2'>
                  <span className='text-white font-bold text-lg'>ADMINISTRADOR</span>
                </div>
              </div>
              <div className='text-right'>
                <span className='text-gray-300 text-sm'>Hola,</span>
                <span className='ml-2 text-white font-bold text-lg'>{user.name}</span>
              </div>
              <button
                onClick={logout}
                className='bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-xl'
              >
                <span className='flex items-center space-x-2'>
                  <span>🚪</span>
                  <span>Cerrar Sesión</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <div className='relative z-10 container mx-auto px-6 py-12'>
        <div className='max-w-4xl mx-auto'>
          <div className='bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-12 shadow-2xl text-center'>
            <div className='mb-8'>
              <h2 className='text-5xl font-bold bg-gradient-to-r from-red-400 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-4'>
                ¡Iniciaste como Administrador!
              </h2>
              <p className='text-gray-300 text-xl mb-8'>
                Tienes acceso completo al sistema de gestión de City Lights
              </p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
              <div onClick={handleAdminUsers} className='bg-red-500/20 backdrop-blur-sm rounded-2xl p-6 border border-red-400/30 hover:cursor-pointer hover:bg-red-500/30 transition'>
                <div className='text-4xl mb-3'>👥</div>
                <h3 className='text-white font-bold text-lg'>Gestión de Usuarios</h3>
                <p className='text-gray-300 text-sm'>Administrar residentes</p>
              </div>

              <div className='bg-purple-500/20 backdrop-blur-sm rounded-2xl p-6 border border-purple-400/30'>
                <div className='text-4xl mb-3'>🏢</div>
                <h3 className='text-white font-bold text-lg'>Gestión del Edificio</h3>
                <p className='text-gray-300 text-sm'>Control total</p>
              </div>

              <div className='bg-pink-500/20 backdrop-blur-sm rounded-2xl p-6 border border-pink-400/30'>
                <div className='text-4xl mb-3'>📊</div>
                <h3 className='text-white font-bold text-lg'>Reportes</h3>
                <p className='text-gray-300 text-sm'>Analytics avanzados</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
