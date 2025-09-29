import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import fondo from '../assets/fondo.avif'
import { ErrorMessage } from '../components/ErrorMessage'
import { SuccessMessage } from '../components/SuccesMessage'

// API URL desde variable de entorno
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export function ForgotPassword () {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const clearMessages = () => {
    setErrorMessage('')
    setSuccessMessage('')
  }

  const validateForm = (): boolean => {
    if (!email.trim()) {
      setErrorMessage('Por favor ingresa tu email')
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setErrorMessage('Por favor ingresa un email válido')
      return false
    }

    return true
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
    clearMessages()
  }

  const fetchUser = async () => {
    if (!validateForm()) return

    setIsLoading(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      const response = await fetch(`${API_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email.trim()
        })
      })

      const data = await response.json()

      if (response.ok) {
        setSuccessMessage('¡Email enviado exitosamente! Se han enviado las instrucciones de recuperación a tu email. Redirigiendo al login...')

        setTimeout(() => {
          navigate('/login')
        }, 4000) // 4 segundos para que lean el mensaje más largo
      } else {
        switch (response.status) {
          case 400:
            if (data.message && data.message.includes('email')) {
              setErrorMessage('El email proporcionado no es válido.')
            } else {
              setErrorMessage('Datos inválidos. Por favor verifica el email ingresado.')
            }
            break
          case 404:
            setErrorMessage('No se encontró una cuenta asociada a este email.')
            break
          case 429:
            setErrorMessage('Demasiados intentos. Por favor espera antes de solicitar otro email.')
            break
          case 500:
            setErrorMessage('Error del servidor. Por favor intenta nuevamente más tarde.')
            break
          default:
            setErrorMessage(data.message || 'Ha ocurrido un error al enviar el email. Por favor intenta nuevamente.')
        }
      }
    } catch (error) {
      setErrorMessage('Error de conexión. Por favor verifica tu conexión a internet e intenta nuevamente.')
      console.error('Forgot password error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='relative h-screen w-screen bg-gradient-to-bl from-blue-900 via-purple-800 to-purple-950'>
      <div className='absolute inset-0'>
        <img
          src={fondo}
          alt='Forgot Password Background'
          className='w-full h-full object-cover opacity-30'
        />
      </div>

      <div className='relative z-10 flex flex-col items-center justify-center h-full text-white p-10'>
        <h1 className='text-5xl font-bold mb-4'>Recuperar Contraseña</h1>
        <p className='text-lg mb-8'>Introduce tu email para recibir las instrucciones de recuperación</p>
        <form className='w-full max-w-md border border-purple-200 p-8 rounded-lg bg-fuchsia-50/30 backdrop-blur-sm'>
          {errorMessage && (<ErrorMessage message={errorMessage} />)}
          {successMessage && (<SuccessMessage message={successMessage} />)}
          <div className='mb-6'>
            <label className='block text-white text-sm font-bold mb-2' htmlFor='email'>
              Email
            </label>
            <input
              className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-100 leading-tight focus:outline-none focus:shadow-outline ${
                errorMessage && errorMessage.includes('email') ? 'border-red-500' : 'border-gray-300'
              }`}
              id='email'
              type='email'
              placeholder='tu.email@example.com'
              value={email}
              onChange={handleEmailChange}
              disabled={isLoading}
            />
          </div>
          <div className='flex flex-col items-center'>
            <button
              className={`${
                isLoading
                  ? 'bg-gray-600 cursor-not-allowed'
                  : 'bg-purple-600 hover:bg-purple-700'
              } text-white font-bold py-3 px-6 rounded focus:outline-none focus:shadow-outline mb-4 w-full transition-colors`}
              type='button'
              onClick={fetchUser}
              disabled={isLoading}
            >
              {isLoading ? 'Enviando...' : 'Enviar Instrucciones'}
            </button>
            <button
              className={`inline-block align-baseline font-bold text-sm text-white hover:text-purple-200 hover:underline ${
                isLoading ? 'cursor-not-allowed opacity-50' : 'hover:cursor-pointer'
              }`}
              onClick={() => !isLoading && navigate('/login')}
              disabled={isLoading}
            >
              ¿Recordaste tu contraseña? Iniciar sesión
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
