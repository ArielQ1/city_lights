export interface PasswordValidation {
  hasMinLength: boolean
  hasUppercase: boolean
  hasLowercase: boolean
  hasNumber: boolean
  hasSpecialChar: boolean
}

/**
 * Valida una contraseña según los criterios del backend
 * @param password - La contraseña a validar
 * @returns Objeto con el estado de cada validación
 */
export const validatePassword = (password: string): PasswordValidation => {
  return {
    hasMinLength: password.length >= 8 && password.length <= 128,
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecialChar: /[@$!%*?&]/.test(password)
  }
}

/**
 * Verifica si una contraseña cumple con todos los requisitos
 * @param validation - Objeto de validación de contraseña
 * @returns true si todos los criterios se cumplen
 */
export const isPasswordValid = (validation: PasswordValidation): boolean => {
  return Object.values(validation).every(valid => valid)
}

/**
 * Verifica si dos contraseñas coinciden
 * @param password - Primera contraseña
 * @param confirmPassword - Segunda contraseña para confirmar
 * @returns true si las contraseñas coinciden
 */
export const doPasswordsMatch = (password: string, confirmPassword: string): boolean => {
  return password === confirmPassword && password.length > 0
}

/**
 * Obtiene el mensaje de error apropiado para una contraseña inválida
 * @param validation - Objeto de validación de contraseña
 * @returns Array de mensajes de error
 */
export const getPasswordErrors = (validation: PasswordValidation): string[] => {
  const errors: string[] = []

  if (!validation.hasMinLength) {
    errors.push('La contraseña debe tener entre 8 y 128 caracteres')
  }
  if (!validation.hasUppercase) {
    errors.push('Debe contener al menos una mayúscula')
  }
  if (!validation.hasLowercase) {
    errors.push('Debe contener al menos una minúscula')
  }
  if (!validation.hasNumber) {
    errors.push('Debe contener al menos un número')
  }
  if (!validation.hasSpecialChar) {
    errors.push('Debe contener al menos un carácter especial (@$!%*?&)')
  }

  return errors
}

/**
 * Genera el regex completo para validación de contraseña (coincide con el backend)
 */
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,128}$/

/**
 * Valida una contraseña usando el regex completo del backend
 * @param password - La contraseña a validar
 * @returns true si cumple con todos los criterios
 */
export const isPasswordValidRegex = (password: string): boolean => {
  return PASSWORD_REGEX.test(password)
}
