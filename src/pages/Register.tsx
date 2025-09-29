import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import fondo from '../assets/fondo.avif'
import { ErrorMessage } from '../components/ErrorMessage'
import { SuccessMessage } from '../components/SuccesMessage'

// API URL desde variable de entorno
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export function Register () {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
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
    if (!name.trim()) {
      setErrorMessage('Por favor ingresa tu nombre completo')
      return false
    }

    if (!email.trim()) {
      setErrorMessage('Por favor ingresa tu email')
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setErrorMessage('Por favor ingresa un email válido')
      return false
    }

    if (!password.trim()) {
      setErrorMessage('Por favor ingresa una contraseña')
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

    // Check if passwords match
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

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value)
    clearMessages()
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
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password
        })
      })

      const data = await response.json()

      if (response.ok) {
        setSuccessMessage('¡Registro exitoso! Se ha enviado un código de verificación a tu email. Redirigiendo a la página de verificación...')

        setTimeout(() => {
          navigate('/verify-account')
        }, 3000) // 3 segundos para que lean el mensaje
      } else {
        switch (response.status) {
          case 400:
            if (data.message && data.message.includes('email')) {
              setErrorMessage('Este email ya está registrado. Por favor usa otro email o inicia sesión.')
            } else if (data.message && data.message.includes('password')) {
              setErrorMessage('La contraseña no cumple con los requisitos mínimos.')
            } else {
              setErrorMessage('Datos inválidos. Por favor verifica la información ingresada.')
            }
            break
          case 409:
            setErrorMessage('Este email ya está registrado. Por favor usa otro email.')
            break
          case 500:
            setErrorMessage('Error del servidor. Por favor intenta nuevamente más tarde.')
            break
          default:
            setErrorMessage(data.message || 'Ha ocurrido un error durante el registro. Por favor intenta nuevamente.')
        }
      }
    } catch (error) {
      setErrorMessage('Error de conexión. Por favor verifica tu conexión a internet e intenta nuevamente.')
      console.error('Registration error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    fetchUser()
  }

  const handleAccount = () => {
    navigate('/login')
  }

  return (
    <div className='relative h-screen w-screen bg-gradient-to-bl from-blue-900 via-purple-800 to-purple-950 grid grid-cols-2'>
      <div className='hidden md:block'>
        <img
          src={fondo}
          alt='Register Illustration'
          className='w-full h-full object-cover'
        />
      </div>
      <div className='flex flex-col items-center justify-center text-white p-10'>
        <h1 className='text-5xl font-bold mb-2'>Unirse a City Lights!</h1>
        <p className='text-lg mb-2'>Crea tu nueva cuenta</p>
        <form className='w-full max-w-sm border border-purple-200 p-6 rounded-lg bg-fuchsia-50/30 backdrop-blur-sm'>
          {errorMessage && (<ErrorMessage message={errorMessage} />)}
          {successMessage && (<SuccessMessage message={successMessage} />)}

          <div className='mb-4'>
            <label className='block text-white text-sm font-bold mb-2' htmlFor='name'>
              Nombre Completo
            </label>
            <input
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-100 leading-tight focus:outline-none focus:shadow-outline ${
                errorMessage && errorMessage.includes('nombre') ? 'border-red-500' : 'border-gray-300'
              }`}
              id='name'
              type='text'
              placeholder='Nombre Completo'
              value={name}
              onChange={handleNameChange}
              disabled={isLoading}
            />
          </div>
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
              placeholder='tu.email@example.com'
              value={email}
              onChange={handleEmailChange}
              disabled={isLoading}
            />
          </div>
          <div className='mb-4'>
            <label className='block text-white text-sm font-bold mb-2' htmlFor='password'>
              Contraseña
            </label>
            <input
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-100 leading-tight focus:outline-none focus:shadow-outline ${
                password && !isPasswordValid() ? 'border-red-500' : password && isPasswordValid() ? 'border-green-500' : 'border-gray-300'
              }`}
              id='password'
              type='password'
              placeholder='******************'
              value={password}
              onChange={handlePasswordChange}
              disabled={isLoading}
            />

            {/* Password validation indicators */}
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
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-100 mb-3 leading-tight focus:outline-none focus:shadow-outline ${
                confirmPassword && !passwordsMatch ? 'border-red-500' : confirmPassword && passwordsMatch && confirmPassword.length > 0 ? 'border-green-500' : 'border-gray-300'
              }`}
              id='confirmPassword'
              type='password'
              placeholder='******************'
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
          <div className='flex items-center justify-between'>
            <button
              className={`font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ${
                isLoading
                  ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                  : 'bg-purple-600 hover:bg-purple-700 text-white hover:scale-105 transition-all duration-200'
              }`}
              type='button'
              onClick={handleSubmit}
              disabled={isLoading}
            >
              {isLoading
                ? (
                  <div className='flex items-center'>
                    <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2' />
                    Registrando...
                  </div>
                  )
                : (
                    'Registrarse'
                  )}
            </button>
            <button
              className='inline-block align-baseline font-bold text-sm text-white hover:text-purple-200 hover:underline hover:cursor-pointer disabled:text-gray-400'
              onClick={handleAccount}
              disabled={isLoading}
            >
              Ya tienes una cuenta?
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
