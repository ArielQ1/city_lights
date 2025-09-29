import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

export function UserDashboard () {
  const { user, isLoading, logout, isAuthenticated, updateUser, userRole } = useAuth()
  const navigate = useNavigate()
  const [isEditingPhone, setIsEditingPhone] = useState(false)
  const [phoneInput, setPhoneInput] = useState('')
  const [updateMessage, setUpdateMessage] = useState('')
  const [isUpdating, setIsUpdating] = useState(false)

  console.log('UserDashboard rendered:', { user, isLoading, isAuthenticated, userRole })

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      console.log('User not authenticated, redirecting to login')
      navigate('/login')
    }
  }, [isLoading, isAuthenticated, navigate])

  useEffect(() => {
    if (user?.telephone) {
      setPhoneInput(user.telephone)
    }
  }, [user])

  const handlePhoneUpdate = async () => {
    if (!phoneInput.trim()) return

    setIsUpdating(true)
    setUpdateMessage('')

    try {
      const updatedUser = await updateUser({ telephone: phoneInput.trim() })

      if (updatedUser) {
        setUpdateMessage('Teléfono actualizado exitosamente')
        setIsEditingPhone(false)
        setTimeout(() => setUpdateMessage(''), 3000)
      } else {
        setUpdateMessage('Error al actualizar el teléfono')
      }
    } catch (error) {
      setUpdateMessage('Error al actualizar el teléfono')
      console.error('Update error:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const cancelEdit = () => {
    setIsEditingPhone(false)
    setPhoneInput(user?.telephone || '')
    setUpdateMessage('')
  }

  if (isLoading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-slate-900 flex items-center justify-center'>
        <div className='text-white text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4' />
          <p className='text-lg'>Cargando tu información...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return null
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 relative overflow-hidden'>
      <div className='absolute inset-0'>
        <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20' />
        <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse' />
        <div className='absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-pulse delay-1000' />
      </div>
      <header className='relative z-10 bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-2xl'>
        <div className='container mx-auto px-6 py-6'>
          <div className='flex justify-between items-center'>
            <div className='flex items-center space-x-4'>
              <div className='relative'>
                <div className='w-14 h-14 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-2xl flex items-center justify-center shadow-xl'>
                  <span className='text-xl font-bold text-white'>CL</span>
                </div>
                <div className='absolute -inset-1 bg-gradient-to-r from-yellow-400 to-red-500 rounded-2xl blur opacity-20 animate-pulse' />
              </div>
              <div>
                <h1 className='text-2xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent'>
                  City Lights Dashboard
                </h1>
              </div>
            </div>

            <div className='flex items-center space-x-6'>
              <div className='bg-gradient-to-r from-blue-500 to-teal-500 px-6 py-2 rounded-xl shadow-lg'>
                <div className='flex items-center space-x-2'>
                  <span className='text-2xl'>👤</span>
                  <span className='text-white font-bold text-lg'>USUARIO</span>
                </div>
              </div>

              <div className='text-right'>
                <span className='text-gray-300 text-sm'>Hola,</span>
                <span className='ml-2 text-white font-bold text-lg'>{user.name}</span>
              </div>

              <button
                onClick={logout}
                className='group relative bg-gradient-to-r from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-xl'
              >
                <span className='relative z-10 flex items-center space-x-2'>
                  <span>🚪</span>
                  <span>Cerrar Sesión</span>
                </span>
                <div className='absolute -inset-1 bg-gradient-to-r from-red-500 to-red-600 rounded-xl blur opacity-30 group-hover:opacity-60 transition-opacity' />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className='container mx-auto px-6 py-8'>
        <div className='grid lg:grid-cols-3 gap-8'>

          <div className='lg:col-span-2'>
            <div className='bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 mb-8'>
              <div className='flex items-start justify-between mb-6'>
                <div>
                  <h1 className='text-3xl font-bold text-white mb-2'>Bienvenido de vuelta</h1>
                  <p className='text-gray-300'>Gestiona tu cuenta y explora los servicios de City Lights</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  user.verified
                    ? 'bg-green-600/20 text-green-400 border border-green-600/30'
                    : 'bg-yellow-600/20 text-yellow-400 border border-yellow-600/30'
                }`}
                >
                  {user.verified ? '✓ Verificado' : '⚠ Pendiente verificación'}
                </div>
              </div>

              <div className='grid md:grid-cols-2 gap-6'>
                <div>
                  <h3 className='text-white font-semibold mb-4'>Información Personal</h3>
                  <div className='space-y-3'>
                    <div>
                      <label className='text-gray-400 text-sm'>Nombre Completo</label>
                      <p className='text-white font-medium'>{user.name}</p>
                    </div>
                    <div>
                      <label className='text-gray-400 text-sm'>Email</label>
                      <p className='text-white font-medium'>{user.email}</p>
                    </div>
                    <div>
                      <label className='text-gray-400 text-sm'>Miembro desde</label>
                      <p className='text-white font-medium'>{formatDate(user.createdAt)}</p>
                    </div>

                    <div>
                      <div className='flex items-center justify-between'>
                        <label className='text-gray-400 text-sm'>Teléfono</label>
                        {!isEditingPhone && (
                          <button
                            onClick={() => setIsEditingPhone(true)}
                            className='text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors'
                          >
                            Editar
                          </button>
                        )}
                      </div>

                      {isEditingPhone
                        ? (
                          <div className='space-y-3 mt-2'>
                            <input
                              type='tel'
                              value={phoneInput}
                              onChange={(e) => setPhoneInput(e.target.value)}
                              className='w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent'
                              placeholder='Ingresa tu teléfono'
                            />
                            <div className='flex space-x-2'>
                              <button
                                onClick={handlePhoneUpdate}
                                disabled={isUpdating || phoneInput.trim() === user.telephone}
                                className='flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all'
                              >
                                {isUpdating ? 'Guardando...' : 'Guardar'}
                              </button>
                              <button
                                onClick={cancelEdit}
                                disabled={isUpdating}
                                className='px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 disabled:opacity-50 transition-colors'
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                          )
                        : (
                          <p className='text-white font-medium'>
                            {user.telephone || 'No especificado'}
                          </p>
                          )}

                      {updateMessage && (
                        <div className={`mt-2 text-sm ${updateMessage.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>
                          {updateMessage}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className='text-white font-semibold mb-4'>Estado de Cuenta</h3>
                  <div className='space-y-3'>
                    <div className='flex items-center justify-between p-3 bg-gray-700/50 rounded-lg'>
                      <span className='text-gray-300'>Verificación</span>
                      <span className={`font-medium ${user.verified ? 'text-green-400' : 'text-yellow-400'}`}>
                        {user.verified ? 'Completa' : 'Pendiente'}
                      </span>
                    </div>
                    <div className='flex items-center justify-between p-3 bg-gray-700/50 rounded-lg'>
                      <span className='text-gray-300'>Tipo de Cuenta</span>
                      <span className='text-purple-400 font-medium'>Residente</span>
                    </div>
                    <div className='flex items-center justify-between p-3 bg-gray-700/50 rounded-lg'>
                      <span className='text-gray-300'>Servicios Activos</span>
                      <span className='text-blue-400 font-medium'>3</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className='grid md:grid-cols-2 gap-6'>
              <div className='bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300'>
                <div className='flex items-center mb-4'>
                  <div className='bg-purple-600 w-12 h-12 rounded-full flex items-center justify-center mr-4'>
                    <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z' />
                    </svg>
                  </div>
                  <div>
                    <h3 className='text-white font-bold text-lg'>Mi Apartamento</h3>
                    <p className='text-gray-400 text-sm'>Unidad 405 - Torre A</p>
                  </div>
                </div>
                <button className='w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors'>
                  Ver Detalles
                </button>
              </div>

              <div className='bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300'>
                <div className='flex items-center mb-4'>
                  <div className='bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mr-4'>
                    <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M10.5 4L12 2l1.5 2M21 3H3l2 8h14l2-8z' />
                    </svg>
                  </div>
                  <div>
                    <h3 className='text-white font-bold text-lg'>Mi Garaje</h3>
                    <p className='text-gray-400 text-sm'>Espacio G-23</p>
                  </div>
                </div>
                <button className='w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors'>
                  Gestionar
                </button>
              </div>

              <div className='bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300'>
                <div className='flex items-center mb-4'>
                  <div className='bg-green-600 w-12 h-12 rounded-full flex items-center justify-center mr-4'>
                    <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' />
                    </svg>
                  </div>
                  <div>
                    <h3 className='text-white font-bold text-lg'>Servicios</h3>
                    <p className='text-gray-400 text-sm'>Mantenimiento y más</p>
                  </div>
                </div>
                <button className='w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition-colors'>
                  Solicitar Servicio
                </button>
              </div>

              <div className='bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300'>
                <div className='flex items-center mb-4'>
                  <div className='bg-orange-600 w-12 h-12 rounded-full flex items-center justify-center mr-4'>
                    <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                    </svg>
                  </div>
                  <div>
                    <h3 className='text-white font-bold text-lg'>Pagos</h3>
                    <p className='text-gray-400 text-sm'>Facturación y historial</p>
                  </div>
                </div>
                <button className='w-full bg-orange-600 hover:bg-orange-700 text-white py-2 rounded-lg transition-colors'>
                  Ver Facturas
                </button>
              </div>
            </div>
          </div>

          <div className='space-y-6'>
            <div className='bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6'>
              <h3 className='text-white font-bold text-lg mb-4'>Actividad Reciente</h3>
              <div className='space-y-4'>
                <div className='flex items-center space-x-3'>
                  <div className='w-8 h-8 bg-green-600 rounded-full flex items-center justify-center'>
                    <span className='text-white text-xs'>✓</span>
                  </div>
                  <div>
                    <p className='text-white text-sm'>Pago procesado</p>
                    <p className='text-gray-400 text-xs'>Hace 2 días</p>
                  </div>
                </div>
                <div className='flex items-center space-x-3'>
                  <div className='w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center'>
                    <span className='text-white text-xs'>🔧</span>
                  </div>
                  <div>
                    <p className='text-white text-sm'>Mantenimiento programado</p>
                    <p className='text-gray-400 text-xs'>Hace 1 semana</p>
                  </div>
                </div>
                <div className='flex items-center space-x-3'>
                  <div className='w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center'>
                    <span className='text-white text-xs'>📧</span>
                  </div>
                  <div>
                    <p className='text-white text-sm'>Bienvenido a City Lights</p>
                    <p className='text-gray-400 text-xs'>{formatDate(user.createdAt)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className='bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6'>
              <h3 className='text-white font-bold text-lg mb-4'>Acciones Rápidas</h3>
              <div className='space-y-3'>
                <button className='w-full text-left p-3 rounded-lg bg-gray-700/50 hover:bg-gray-700/70 text-white transition-colors'>
                  📞 Contactar Conserjería
                </button>
                <button className='w-full text-left p-3 rounded-lg bg-gray-700/50 hover:bg-gray-700/70 text-white transition-colors'>
                  🚨 Reportar Emergencia
                </button>
                <button className='w-full text-left p-3 rounded-lg bg-gray-700/50 hover:bg-gray-700/70 text-white transition-colors'>
                  💳 Realizar Pago
                </button>
                <button className='w-full text-left p-3 rounded-lg bg-gray-700/50 hover:bg-gray-700/70 text-white transition-colors'>
                  ⚙️ Configuración
                </button>
              </div>
            </div>

            <div className='bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden'>
              <div className='bg-gradient-to-r from-purple-600 to-blue-600 w-full h-48 flex items-center justify-center'>
                <div className='text-center text-white'>
                  <div className='text-6xl mb-2'>🏢</div>
                  <h4 className='font-bold text-xl'>City Lights</h4>
                </div>
              </div>
              <div className='p-4'>
                <h4 className='text-white font-semibold'>Tu hogar en City Lights</h4>
                <p className='text-gray-400 text-sm'>Viviendo en el corazón de la ciudad con máxima seguridad</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
