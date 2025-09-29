import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { CardUsers } from '../components/CardUsers'
import { useAuth } from '../hooks/useAuth'
import type { User } from '../user.types.d'

interface Role {
  id: string
  name: string
  description?: string
}

export function UserManagement () {
  const { isLoading, isAuthenticated, userRole, getAllUsers, getRoles, createUser, logout } = useAuth()
  const [users, setUsers] = useState<User[]>([])
  const [roles, setRoles] = useState<Role[]>([])
  const [loadingUsers, setLoadingUsers] = useState(false)
  const [hasLoadedUsers, setHasLoadedUsers] = useState(false)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    telephone: '',
    verified: false,
    roleId: ''
  })

  const loadRoles = async () => {
    try {
      const fetchedRoles = await getRoles()
      if (fetchedRoles) {
        setRoles(fetchedRoles)
        if (!formData.roleId && fetchedRoles.length > 0) {
          setFormData(prev => ({ ...prev, roleId: fetchedRoles[0].id }))
        }
      }
    } catch (error) {
      console.error('Error loading roles:', error)
    }
  }

  const handleCreateUser = async () => {
    await loadRoles()
    setIsCreateModalOpen(true)
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsCreating(true)

    try {
      console.log('Creating user with data:', formData)
      const newUser = await createUser(formData)

      if (newUser) {
        console.log('User created successfully:', newUser)
        setIsCreateModalOpen(false)
        setFormData({
          name: '',
          email: '',
          password: '',
          telephone: '',
          verified: false,
          roleId: roles.length > 0 ? roles[0].id : ''
        })
        await refreshUsers()
      } else {
        console.error('Error creating user - createUser returned null')
        alert('Error al crear el usuario. Por favor, inténtalo de nuevo.')
      }
    } catch (error) {
      console.error('Exception creating user:', error)
      alert('Error inesperado al crear el usuario. Por favor, inténtalo de nuevo.')
    } finally {
      setIsCreating(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  useEffect(() => {
    const fetchUsers = async () => {
      setLoadingUsers(true)
      try {
        const allUsers = await getAllUsers()
        console.log('Fetched users:', allUsers)
        setUsers(allUsers || [])
        setHasLoadedUsers(true)
      } catch (error) {
        console.error('Error fetching users:', error)
      } finally {
        setLoadingUsers(false)
      }
    }

    if (!isLoading && isAuthenticated && userRole === 'admin' && !hasLoadedUsers) {
      fetchUsers()
    } else {
      console.log('Conditions not met:', { isLoading, isAuthenticated, userRole, hasLoadedUsers })
    }
  }, [isLoading, isAuthenticated, userRole, hasLoadedUsers])

  const refreshUsers = async () => {
    console.log('Manually refreshing users...')
    setLoadingUsers(true)
    setHasLoadedUsers(false)
    try {
      const allUsers = await getAllUsers()
      console.log('Manually fetched users:', allUsers)
      setUsers(allUsers || [])
      setHasLoadedUsers(true)
    } catch (error) {
      console.error('Error manually fetching users:', error)
    } finally {
      setLoadingUsers(false)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-purple-900 relative overflow-hidden'>
      <div className='flex justify-between items-center px-6 pt-5 mb-4'>
        <button
          onClick={logout}
          disabled={loadingUsers || isLoading}
          className='bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2'
        >
          Salir
        </button>
        <h2 className='text-4xl font-bold text-white text-center flex-1'>Gestión de Usuarios</h2>
        <div className='flex gap-3'>
          <button
            onClick={handleCreateUser}
            disabled={loadingUsers || isLoading || isCreating}
            className='bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2'
          >
            <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
            </svg>
            <span>Crear Usuario</span>
          </button>
          <button
            onClick={refreshUsers}
            disabled={loadingUsers || isLoading}
            className='bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2'
          >
            <span>{loadingUsers ? 'Cargando...' : 'Actualizar'}</span>
          </button>
        </div>
      </div>
      {isLoading || loadingUsers
        ? (
          <div className='text-white text-center'>
            <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4' />
            <p className='text-lg'>Cargando usuarios...</p>
          </div>
          )
        : users.length === 0
          ? (
            <p className='text-white text-center'>No hay usuarios registrados.</p>
            )
          : (
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5'>
              {users.map(user => (
                <CardUsers
                  key={user.id}
                  id={user.id}
                  name={user.name}
                  email={user.email}
                  verified={user.verified}
                  telephone={user.telephone}
                  createdAt={new Date(user.createdAt).toLocaleDateString()}
                  roleId={user.roleId}
                  role={user.role}
                  onUserUpdated={refreshUsers}
                  onUserDeleted={refreshUsers}
                />
              ))}
            </div>
            )}

      {isCreateModalOpen && createPortal(
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999]'>
          <div className='bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl max-h-[90vh] overflow-y-auto'>
            <div className='flex items-center justify-between mb-6'>
              <h2 className='text-2xl font-bold text-gray-800'>Crear Usuario</h2>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                disabled={isCreating}
                className='text-gray-500 hover:text-gray-700 disabled:cursor-not-allowed transition-colors'
              >
                <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                </svg>
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className='space-y-4'>
              <div>
                <label htmlFor='name' className='block text-sm font-medium text-gray-700 mb-1'>
                  Nombre completo *
                </label>
                <input
                  type='text'
                  id='name'
                  name='name'
                  value={formData.name}
                  onChange={handleInputChange}
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all'
                  required
                  disabled={isCreating}
                />
              </div>

              <div>
                <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-1'>
                  Correo electrónico *
                </label>
                <input
                  type='email'
                  id='email'
                  name='email'
                  value={formData.email}
                  onChange={handleInputChange}
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all'
                  required
                  disabled={isCreating}
                />
              </div>

              <div>
                <label htmlFor='password' className='block text-sm font-medium text-gray-700 mb-1'>
                  Contraseña *
                </label>
                <input
                  type='password'
                  id='password'
                  name='password'
                  value={formData.password}
                  onChange={handleInputChange}
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all'
                  required
                  disabled={isCreating}
                  minLength={6}
                />
              </div>

              <div>
                <label htmlFor='telephone' className='block text-sm font-medium text-gray-700 mb-1'>
                  Teléfono *
                </label>
                <input
                  type='tel'
                  id='telephone'
                  name='telephone'
                  value={formData.telephone}
                  onChange={handleInputChange}
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all'
                  required
                  disabled={isCreating}
                />
              </div>

              <div>
                <label htmlFor='roleId' className='block text-sm font-medium text-gray-700 mb-1'>
                  Rol *
                </label>
                <select
                  id='roleId'
                  name='roleId'
                  value={formData.roleId}
                  onChange={handleInputChange}
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all'
                  required
                  disabled={isCreating}
                >
                  {roles.length === 0 && (
                    <option value=''>Cargando roles...</option>
                  )}
                  {roles.map(role => (
                    <option key={role.id} value={role.id}>
                      {role.name} {role.description && `- ${role.description}`}
                    </option>
                  ))}
                </select>
              </div>

              <div className='flex items-center'>
                <input
                  type='checkbox'
                  id='verified'
                  name='verified'
                  checked={formData.verified}
                  onChange={handleInputChange}
                  className='h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded'
                  disabled={isCreating}
                />
                <label htmlFor='verified' className='ml-2 block text-sm font-medium text-gray-700'>
                  Usuario verificado
                </label>
              </div>

              <div className='flex gap-3 pt-4'>
                <button
                  type='button'
                  onClick={() => setIsCreateModalOpen(false)}
                  disabled={isCreating}
                  className='flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg transition-colors font-medium'
                >
                  Cancelar
                </button>
                <button
                  type='submit'
                  disabled={isCreating}
                  className='flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-green-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors font-medium flex items-center justify-center gap-2'
                >
                  {isCreating && (
                    <svg className='w-4 h-4 animate-spin' fill='none' viewBox='0 0 24 24'>
                      <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                      <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z' />
                    </svg>
                  )}
                  {isCreating ? 'Creando...' : 'Crear Usuario'}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}
