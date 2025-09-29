import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import fondo from '../assets/fondo.avif'
import { ErrorMessage } from '../components/ErrorMessage'
import { SuccessMessage } from '../components/SuccesMessage'

// API URL desde variable de entorno
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export function VerifyAccount () {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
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

    if (!code.trim()) {
      setErrorMessage('Por favor ingresa el código de verificación')
      return false
    }

    if (code.trim().length !== 6) {
      setErrorMessage('El código de verificación debe tener 6 dígitos')
      return false
    }

    return true
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
    clearMessages()
  }

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCode(e.target.value)
    clearMessages()
  }

  const fetchUser = async () => {
    if (!validateForm()) return

    setIsLoading(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      const response = await fetch(`${API_URL}/auth/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email.trim(),
          code: code.trim()
        })
      })

      const data = await response.json()

      if (response.ok) {
        setSuccessMessage('¡Cuenta verificada exitosamente! Redirigiendo al dashboard...')

        setTimeout(() => {
          navigate('/')
        }, 3000) // 3 segundos para que lean el mensaje
      } else {
        switch (response.status) {
          case 400:
            if (data.message && data.message.includes('code')) {
              setErrorMessage('El código de verificación es inválido o ha expirado.')
            } else if (data.message && data.message.includes('email')) {
              setErrorMessage('El email proporcionado no es válido.')
            } else {
              setErrorMessage('Datos inválidos. Por favor verifica la información ingresada.')
            }
            break
          case 401:
            setErrorMessage('Código de verificación incorrecto.')
            break
          case 404:
            setErrorMessage('Usuario no encontrado o ya verificado.')
            break
          case 410:
            setErrorMessage('El código de verificación ha expirado. Por favor solicita uno nuevo.')
            break
          case 500:
            setErrorMessage('Error del servidor. Por favor intenta nuevamente más tarde.')
            break
          default:
            setErrorMessage(data.message || 'Ha ocurrido un error durante la verificación. Por favor intenta nuevamente.')
        }
      }
    } catch (error) {
      setErrorMessage('Error de conexión. Por favor verifica tu conexión a internet e intenta nuevamente.')
      console.error('Verify account error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='relative h-screen w-screen bg-gradient-to-bl from-blue-900 via-purple-800 to-purple-950'>
      <div className='absolute inset-0'>
        <img
          src={fondo}
          alt='Verify Account Background'
          className='w-full h-full object-cover opacity-30'
        />
      </div>

      <div className='relative z-10 flex flex-col items-center justify-center h-full text-white p-10'>
        <h1 className='text-5xl font-bold mb-4'>Verifica tu Cuenta</h1>
        <p className='text-lg mb-8'>Por Favor Introduce el codigo de verificacion enviado a tu Email</p>
        <form className='w-full max-w-md border border-purple-200 p-8 rounded-lg bg-fuchsia-50/30 backdrop-blur-sm'>
          {errorMessage && (<ErrorMessage message={errorMessage} />)}
          {successMessage && (<SuccessMessage message={successMessage} />)}
          <div className='mb-6'>
            <label className='block text-white text-sm font-bold mb-2' htmlFor='name'>
              Email
            </label>
            <input
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-100 leading-tight focus:outline-none focus:shadow-outline ${
                errorMessage && errorMessage.includes('email') ? 'border-red-500' : 'border-gray-300'
              }`}
              id='email'
              type='email'
              placeholder='Introduce tu email'
              value={email}
              onChange={handleEmailChange}
              disabled={isLoading}
            />
          </div>
          <div className='mb-6'>
            <label className='block text-white text-sm font-bold mb-2' htmlFor='code'>
              Codigo de Verificacion
            </label>
            <input
              className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-100 text-center text-2xl tracking-widest leading-tight focus:outline-none focus:shadow-outline ${
                errorMessage && errorMessage.includes('código') ? 'border-red-500' : 'border-gray-300'
              }`}
              id='code'
              type='text'
              placeholder='000000'
              maxLength={6}
              value={code}
              onChange={handleCodeChange}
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
              {isLoading ? 'Verificando...' : 'Verificar Cuenta'}
            </button>
            <a
              className={`inline-block align-baseline font-bold text-sm text-white hover:text-purple-200 ${
                isLoading ? 'cursor-not-allowed opacity-50' : 'hover:cursor-pointer'
              }`}
              href='#'
              onClick={(e) => {
                if (isLoading) {
                  e.preventDefault()
                }
              }}
            >
              No reciviste el Codigo? Reenviar
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
