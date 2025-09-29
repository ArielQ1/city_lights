export interface User {
  id: string
  name: string
  email: string
  telephone: string
  verified: boolean
  createdAt: string
  roleId?: string  // ID del rol del usuario
  role?: string    // Nombre del rol (admin, user, etc.)
}
