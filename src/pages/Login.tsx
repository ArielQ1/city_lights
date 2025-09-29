import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import fondo from '../assets/fondo.avif'
import { SuccessMessage } from '../components/SuccesMessage'

// API URL desde variable de entorno
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export function Login () {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const clearMessages = () => {
    setErrorMessage('')
    setSuccessMessage('')
  }

  const validateForm = (): boolean => {
    if (!email.trim()) {
      setErrorMessage('Por favor ingresa tu email')
      return false
    }

    if (!password.trim()) {
      setErrorMessage('Por favor ingresa tu contraseña')
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setErrorMessage('Por favor ingresa un email válido')
      return false
    }

    return true
  }

  const fetchUser = async () => {
    if (!validateForm()) return

    setIsLoading(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email.trim(),
          password
        })
      })

      const data = await response.json()

      if (response.ok) {
        setSuccessMessage('¡Inicio de sesión exitoso! Redirigiendo...')
        localStorage.setItem('token', data.accessToken)

        if (data.user && data.user.id) {
          localStorage.setItem('userId', data.user.id)
        }

        setTimeout(() => {
          navigate('/dashboard')
        }, 1500)
      } else {
        switch (response.status) {
          case 401:
            if (data.message === 'Cuenta no verificada. Por favor verifica tu email') {
              setErrorMessage('Tu cuenta aún no está verificada. Por favor revisa tu email y verifica tu cuenta.')
            } else if (data.message === 'Credenciales inválidas') {
              setErrorMessage('Email o contraseña incorrectos. Por favor verifica tus datos.')
            } else {
              setErrorMessage('Credenciales inválidas. Por favor verifica tu email y contraseña.')
            }
            break
          case 400:
            setErrorMessage('Datos inválidos. Por favor verifica la información ingresada.')
            break
          case 500:
            setErrorMessage('Error del servidor. Por favor intenta nuevamente más tarde.')
            break
          default:
            setErrorMessage(data.message || 'Ha ocurrido un error. Por favor intenta nuevamente.')
        }
      }
    } catch (error) {
      setErrorMessage('Error de conexión. Por favor verifica tu conexión a internet e intenta nuevamente.')
      console.error('Login error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    fetchUser()
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
    clearMessages()
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
    clearMessages()
  }

  return (
    <div className='relative h-screen w-screen bg-gradient-to-bl from-blue-900 via-purple-800 to-purple-950 grid grid-cols-2'>
      <div className='flex flex-col items-center justify-center text-white p-10'>
        <h1 className='text-5xl font-bold mb-4'>Bienvenido a City Lights!</h1>
        <p className='text-lg mb-8'>Por favor Ingrese con su cuenta</p>
        <form className='w-full max-w-sm border border-purple-200 p-6 rounded-lg bg-fuchsia-50/30 backdrop-blur-sm'>
          {errorMessage && (
            <div className='mb-4 p-3 bg-red-500/20 border border-red-500 rounded-lg'>
              <div className='flex items-center'>
                <span className='text-red-400 mr-2'>⚠️</span>
                <p className='text-red-200 text-sm'>{errorMessage}</p>
              </div>
            </div>
          )}

          {successMessage && (<SuccessMessage message={successMessage} />)}

          <div className='mb-4'>
            <label className='block text-white text-sm font-bold mb-2' htmlFor='email'>
              Email
            </label>
            <input
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-100 leading-tight focus:outline-none focus:shadow-outline ${
                errorMessage && errorMessage.includes('email') ? 'border-red-500' : 'border-gray-300'
              }`}
              id='email'
              type='email'
              placeholder='tu.email@ejemplo.com'
              value={email}
              onChange={handleEmailChange}
              disabled={isLoading}
            />
          </div>
          <div className='mb-6'>
            <label className='block text-white text-sm font-bold mb-2' htmlFor='password'>
              Contraseña
            </label>
            <input
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-100 mb-3 leading-tight focus:outline-none focus:shadow-outline ${
                errorMessage && errorMessage.includes('contraseña') ? 'border-red-500' : 'border-gray-300'
              }`}
              id='password'
              type='password'
              placeholder='******************'
              value={password}
              onChange={handlePasswordChange}
              disabled={isLoading}
            />
          </div>
          <div className='flex items-center justify-between'>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className={`font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ${
                isLoading
                  ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                  : 'bg-purple-600 hover:bg-purple-700 text-white hover:scale-105 transition-all duration-200'
              }`}
              type='button'
            >
              {isLoading
                ? (
                  <div className='flex items-center'>
                    <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2' />
                    Ingresando...
                  </div>
                  )
                : (
                    'Iniciar Sesión'
                  )}
            </button>
            <button
              className='inline-block align-baseline font-bold text-sm text-white hover:text-purple-200 disabled:text-gray-400'
              onClick={() => navigate('/forgot-password')}
              disabled={isLoading}
            >
              ¿Olvidó su Contraseña?
            </button>
          </div>

          {errorMessage && errorMessage.includes('verificada') && (
            <div className='mt-4 text-center'>
              <button
                onClick={() => navigate('/verify-account')}
                className='text-sm text-purple-300 hover:text-purple-100 underline'
                disabled={isLoading}
              >
                Ir a verificar cuenta
              </button>
            </div>
          )}
        </form>
      </div>
      <div className='hidden md:block'>
        <img
          src={fondo}
          alt='Login Illustration'
          className='w-full h-full object-cover'
        />
      </div>

    </div>
  )
}
