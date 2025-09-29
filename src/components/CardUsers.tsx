import { useState } from 'react'
import { createPortal } from 'react-dom'
import type { User } from '../user.types.d'
import { useAuth } from '../hooks/useAuth'

interface CardUsersProps extends User {
  onUserUpdated?: () => void // Callback para refrescar la lista de usuarios
  onUserDeleted?: () => void // Callback para refrescar la lista de usuarios
}

export function CardUsers ({ id, name, email, telephone, createdAt, onUserUpdated, onUserDeleted }: CardUsersProps) {
  const { updateUserById, deleteUser, getUserById } = useAuth()
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name,
    email,
    telephone
  })

  const handleEdit = async () => {
    setIsLoading(true)
    try {
      // Obtener los datos más recientes del usuario antes de editar
      const currentUser = await getUserById(id)
      if (currentUser) {
        setFormData({
          name: currentUser.name,
          email: currentUser.email,
          telephone: currentUser.telephone
        })
      }
      setIsEditModalOpen(true)
    } catch (error) {
      console.error('Error al obtener datos del usuario:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = () => {
    setIsDeleteModalOpen(true)
  }

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const updates = {
        name: formData.name,
        email: formData.email,
        telephone: formData.telephone
      }

      console.log('Actualizando usuario:', { id, updates })
      const updatedUser = await updateUserById(id, updates)
      console.log('Resultado de updateUserById:', updatedUser)

      if (updatedUser) {
        console.log('Usuario actualizado exitosamente:', updatedUser)
        setIsEditModalOpen(false)
        onUserUpdated?.() // Notificar al componente padre para refrescar la lista
      } else {
        console.error('Error al actualizar el usuario - updateUserById retornó null')
        alert('Error al actualizar el usuario. Por favor, inténtalo de nuevo.')
      }
    } catch (error) {
      console.error('Excepción al actualizar usuario:', error)
      alert('Error inesperado al actualizar el usuario. Por favor, inténtalo de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteConfirm = async () => {
    setIsLoading(true)

    try {
      console.log('Iniciando eliminación del usuario:', { id, name })
      const success = await deleteUser(id)
      console.log('Resultado de deleteUser:', success)

      if (success) {
        console.log('Usuario eliminado exitosamente')
        setIsDeleteModalOpen(false)
        onUserDeleted?.() // Notificar al componente padre para refrescar la lista
      } else {
        console.error('Error al eliminar el usuario - deleteUser retornó false')
        alert('Error al eliminar el usuario. Por favor, inténtalo de nuevo.')
      }
    } catch (error) {
      console.error('Excepción al eliminar usuario:', error)
      alert('Error inesperado al eliminar el usuario. Por favor, inténtalo de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }
  return (
    <div className='bg-purple-500/20 backdrop-blur-sm flex flex-col items-center max-w-md rounded-2xl p-6 border border-purple-400/30 hover:bg-purple-500/30 transition-all duration-300 shadow-lg hover:shadow-xl'>
      <div className='text-4xl mb-4 bg-gradient-to-tl from-blue-800 via-purple-500 to-pink-700 rounded-full w-16 h-16 font-bold text-fuchsia-100 grid place-content-center shadow-md'>{name[0].toUpperCase()}</div>

      {/* User Information */}
      <div className='text-center mb-6 space-y-2 w-full'>
        <h3 className='text-white font-bold text-xl mb-3 text-center'>{name}</h3>

        <div className='flex items-center justify-center gap-2 mb-2'>
          <svg className='w-4 h-4 text-purple-300' fill='currentColor' viewBox='0 0 20 20'>
            <path d='M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z' />
            <path d='M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z' />
          </svg>
          <p className='text-gray-200 text-sm font-medium'>{email}</p>
        </div>

        <div className='flex items-center justify-center gap-2 mb-2'>
          <svg className='w-4 h-4 text-purple-300' fill='currentColor' viewBox='0 0 20 20'>
            <path d='M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z' />
          </svg>
          <p className='text-gray-200 text-sm font-medium'>{telephone}</p>
        </div>

        <div className='flex items-center justify-center gap-2'>
          <svg className='w-4 h-4 text-purple-300' fill='currentColor' viewBox='0 0 20 20'>
            <path fillRule='evenodd' d='M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z' clipRule='evenodd' />
          </svg>
          <p className='text-gray-200 text-sm font-medium'>{createdAt}</p>
        </div>
      </div>

      <div className='flex gap-3 w-full'>
        <button
          onClick={handleEdit}
          disabled={isLoading}
          className='flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg'
        >
          {isLoading
            ? (
              <svg className='w-4 h-4 animate-spin' fill='none' viewBox='0 0 24 24'>
                <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z' />
              </svg>
              )
            : (
              <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                <path d='M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z' />
              </svg>
              )}
          {isLoading ? 'Cargando...' : 'Editar'}
        </button>

        <button
          onClick={handleDelete}
          disabled={isLoading}
          className='flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg'
        >
          {isLoading
            ? (
              <svg className='w-4 h-4 animate-spin' fill='none' viewBox='0 0 24 24'>
                <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z' />
              </svg>
              )
            : (
              <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                <path fillRule='evenodd' d='M9 2a1 1 0 000 2h2a1 1 0 100-2H9z' clipRule='evenodd' />
                <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z' clipRule='evenodd' />
              </svg>
              )}
          Eliminar
        </button>
      </div>

      {/* Modales renderizados en el nivel superior del DOM */}
      {isEditModalOpen && createPortal(
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999]'>
          <div className='bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl'>
            <div className='flex items-center justify-between mb-6'>
              <h2 className='text-2xl font-bold text-gray-800'>Editar Usuario</h2>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className='text-gray-500 hover:text-gray-700 transition-colors'
              >
                <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                </svg>
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className='space-y-4'>
              <div>
                <label htmlFor='name' className='block text-sm font-medium text-gray-700 mb-1'>
                  Nombre completo
                </label>
                <input
                  type='text'
                  id='name'
                  name='name'
                  value={formData.name}
                  onChange={handleInputChange}
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all'
                  required
                />
              </div>

              <div>
                <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-1'>
                  Correo electrónico
                </label>
                <input
                  type='email'
                  id='email'
                  name='email'
                  value={formData.email}
                  onChange={handleInputChange}
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all'
                  required
                />
              </div>

              <div>
                <label htmlFor='telephone' className='block text-sm font-medium text-gray-700 mb-1'>
                  Teléfono
                </label>
                <input
                  type='tel'
                  id='telephone'
                  name='telephone'
                  value={formData.telephone}
                  onChange={handleInputChange}
                  className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all'
                  required
                />
              </div>

              <div className='flex gap-3 pt-4'>
                <button
                  type='button'
                  onClick={() => setIsEditModalOpen(false)}
                  disabled={isLoading}
                  className='flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg transition-colors font-medium'
                >
                  Cancelar
                </button>
                <button
                  type='submit'
                  disabled={isLoading}
                  className='flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors font-medium flex items-center justify-center gap-2'
                >
                  {isLoading && (
                    <svg className='w-4 h-4 animate-spin' fill='none' viewBox='0 0 24 24'>
                      <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                      <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z' />
                    </svg>
                  )}
                  {isLoading ? 'Guardando...' : 'Guardar cambios'}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {isDeleteModalOpen && createPortal(
        <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999]'>
          <div className='bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl'>
            <div className='flex items-center justify-center mb-4'>
              <div className='w-16 h-16 bg-red-100 rounded-full flex items-center justify-center'>
                <svg className='w-8 h-8 text-red-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z' />
                </svg>
              </div>
            </div>

            <div className='text-center mb-6'>
              <h2 className='text-xl font-bold text-gray-800 mb-2'>¿Eliminar usuario?</h2>
              <p className='text-gray-600 mb-2'>
                Estás a punto de eliminar a <span className='font-semibold'>{name}</span>
              </p>
              <p className='text-sm text-gray-500'>
                Esta acción no se puede deshacer. Toda la información del usuario será eliminada permanentemente.
              </p>
            </div>

            <div className='flex gap-3'>
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                disabled={isLoading}
                className='flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 disabled:bg-gray-300 disabled:cursor-not-allowed rounded-lg transition-colors font-medium'
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteConfirm}
                disabled={isLoading}
                className='flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors font-medium flex items-center justify-center gap-2'
              >
                {isLoading && (
                  <svg className='w-4 h-4 animate-spin' fill='none' viewBox='0 0 24 24'>
                    <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                    <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z' />
                  </svg>
                )}
                {isLoading ? 'Eliminando...' : 'Sí, eliminar'}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}
