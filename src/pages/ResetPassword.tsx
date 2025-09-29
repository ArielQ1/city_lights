import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import fondo from '../assets/fondo.avif'
import { ErrorMessage } from '../components/ErrorMessage'
import { SuccessMessage } from '../components/SuccesMessage'

// API URL desde variable de entorno
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export function ResetPassword () {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [passwordValidation, setPasswordValidation] = useState({
    hasMinLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecialChar: false
  })
  const [passwordsMatch, setPasswordsMatch] = useState(true)
  const [showValidation, setShowValidation] = useState(false)

  const clearMessages = () => {
    setErrorMessage('')
    setSuccessMessage('')
  }

  const validateForm = (): boolean => {
    if (!password.trim()) {
      setErrorMessage('Por favor ingresa una nueva contraseña')
      return false
    }

    if (!isPasswordValid()) {
      setErrorMessage('La contraseña no cumple con todos los requisitos')
      return false
    }

    if (!passwordsMatch) {
      setErrorMessage('Las contraseñas no coinciden')
      return false
    }

    return true
  }

  const validatePassword = (pass: string) => {
    const validation = {
      hasMinLength: pass.length >= 8 && pass.length <= 128,
      hasUppercase: /[A-Z]/.test(pass),
      hasLowercase: /[a-z]/.test(pass),
      hasNumber: /\d/.test(pass),
      hasSpecialChar: /[@$!%*?&]/.test(pass)
    }
    setPasswordValidation(validation)
    return validation
  }

  const isPasswordValid = () => {
    return Object.values(passwordValidation).every(valid => valid)
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value
    setPassword(newPassword)
    validatePassword(newPassword)
    setShowValidation(newPassword.length > 0)
    clearMessages()

    if (confirmPassword) {
      setPasswordsMatch(newPassword === confirmPassword)
    }
  }

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newConfirmPassword = e.target.value
    setConfirmPassword(newConfirmPassword)
    setPasswordsMatch(password === newConfirmPassword)
    clearMessages()
  }

  const handleReset = async () => {
    if (!validateForm()) return

    setIsLoading(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          token: (new URLSearchParams(window.location.search)).get('token'),
          password
        })
      })

      const data = await response.json()

      if (response.ok) {
        setSuccessMessage('¡Contraseña restablecida exitosamente! Redirigiendo al login...')

        setTimeout(() => {
          navigate('/login')
        }, 3000) // 3 segundos para que lean el mensaje
      } else {
        switch (response.status) {
          case 400:
            if (data.message && data.message.includes('token')) {
              setErrorMessage('El enlace de restablecimiento ha expirado o no es válido. Por favor solicita uno nuevo.')
            } else if (data.message && data.message.includes('password')) {
              setErrorMessage('La contraseña no cumple con los requisitos mínimos.')
            } else {
              setErrorMessage('Datos inválidos. Por favor verifica la información ingresada.')
            }
            break
          case 401:
            setErrorMessage('Token de restablecimiento inválido o expirado.')
            break
          case 404:
            setErrorMessage('Usuario no encontrado.')
            break
          case 500:
            setErrorMessage('Error del servidor. Por favor intenta nuevamente más tarde.')
            break
          default:
            setErrorMessage(data.message || 'Ha ocurrido un error al restablecer la contraseña. Por favor intenta nuevamente.')
        }
      }
    } catch (error) {
      setErrorMessage('Error de conexión. Por favor verifica tu conexión a internet e intenta nuevamente.')
      console.error('Reset password error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='relative h-screen w-screen bg-gradient-to-bl from-blue-900 via-purple-800 to-purple-950'>
      <div className='absolute inset-0'>
        <img
          src={fondo}
          alt='Reset Password Background'
          className='w-full h-full object-cover opacity-30'
        />
      </div>

      <div className='relative z-10 flex flex-col items-center justify-center h-full text-white p-10'>
        <h1 className='text-5xl font-bold mb-4'>Restablece tu contraseña</h1>
        <p className='text-lg mb-8'>Por favor, introduzca su nueva contraseña a continuación</p>
        <form className='w-full max-w-md border border-purple-200 p-8 rounded-lg bg-fuchsia-50/30 backdrop-blur-sm'>
          {errorMessage && (<ErrorMessage message={errorMessage} />)}
          {successMessage && (<SuccessMessage message={successMessage} />)}
          <div className='mb-6'>
            <label className='block text-white text-sm font-bold mb-2' htmlFor='newPassword'>
              Nueva Contraseña
            </label>
            <input
              className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-100 leading-tight focus:outline-none focus:shadow-outline ${
                errorMessage && errorMessage.includes('contraseña') ? 'border-red-500' : password && !isPasswordValid() ? 'border-red-500' : password && isPasswordValid() ? 'border-green-500' : 'border-gray-300'
              }`}
              id='newPassword'
              type='password'
              placeholder='Ingresa tu nueva contraseña'
              value={password}
              onChange={handlePasswordChange}
              disabled={isLoading}
            />
            {showValidation && (
              <div className='mt-2 text-xs space-y-1'>
                <div className={`flex items-center ${passwordValidation.hasMinLength ? 'text-green-400' : 'text-red-400'}`}>
                  <span className='mr-2'>{passwordValidation.hasMinLength ? '✓' : '✗'}</span>
                  Entre 8 y 128 caracteres
                </div>
                <div className={`flex items-center ${passwordValidation.hasUppercase ? 'text-green-400' : 'text-red-400'}`}>
                  <span className='mr-2'>{passwordValidation.hasUppercase ? '✓' : '✗'}</span>
                  Al menos una mayúscula
                </div>
                <div className={`flex items-center ${passwordValidation.hasLowercase ? 'text-green-400' : 'text-red-400'}`}>
                  <span className='mr-2'>{passwordValidation.hasLowercase ? '✓' : '✗'}</span>
                  Al menos una minúscula
                </div>
                <div className={`flex items-center ${passwordValidation.hasNumber ? 'text-green-400' : 'text-red-400'}`}>
                  <span className='mr-2'>{passwordValidation.hasNumber ? '✓' : '✗'}</span>
                  Al menos un número
                </div>
                <div className={`flex items-center ${passwordValidation.hasSpecialChar ? 'text-green-400' : 'text-red-400'}`}>
                  <span className='mr-2'>{passwordValidation.hasSpecialChar ? '✓' : '✗'}</span>
                  Al menos un carácter especial (@$!%*?&)
                </div>
              </div>
            )}
          </div>
          <div className='mb-6'>
            <label className='block text-white text-sm font-bold mb-2' htmlFor='confirmPassword'>
              Confirmar Contraseña
            </label>
            <input
              className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-100 leading-tight focus:outline-none focus:shadow-outline ${
                confirmPassword && !passwordsMatch ? 'border-red-500' : confirmPassword && passwordsMatch && confirmPassword.length > 0 ? 'border-green-500' : 'border-gray-300'
              }`}
              id='confirmPassword'
              type='password'
              placeholder='Confirma tu nueva contraseña'
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              disabled={isLoading}
            />
            {confirmPassword && (
              <div className={`text-xs mt-1 ${passwordsMatch ? 'text-green-400' : 'text-red-400'}`}>
                <span className='mr-2'>{passwordsMatch ? '✓' : '✗'}</span>
                {passwordsMatch ? 'Las contraseñas coinciden' : 'Las contraseñas no coinciden'}
              </div>
            )}
          </div>
          <div className='flex flex-col items-center'>
            <button
              className={`${
                isLoading
                  ? 'bg-gray-600 cursor-not-allowed'
                  : 'bg-purple-600 hover:bg-purple-700'
              } text-white font-bold py-3 px-6 rounded focus:outline-none focus:shadow-outline mb-4 w-full transition-colors`}
              type='button'
              onClick={handleReset}
              disabled={isLoading}
            >
              {isLoading ? 'Restableciendo...' : 'Restablecer Contraseña'}
            </button>
            <button
              className={`inline-block align-baseline font-bold text-sm text-white hover:text-purple-200 hover:underline ${
                isLoading ? 'cursor-not-allowed opacity-50' : 'hover:cursor-pointer'
              }`}
              onClick={() => !isLoading && navigate('/login')}
              disabled={isLoading}
            >
              Recordaste tu contraseña? Login
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
