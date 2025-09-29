import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

// API URL desde variable de entorno
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

interface User {
  id: string
  name: string
  email: string
  telephone: string
  verified: boolean
  createdAt: string
  roleId?: string  // ID del rol del usuario
  role?: string    // Nombre del rol (admin, user, etc.)
}

interface Role {
  id: string
  name: string
  description?: string
}

interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  isAuthenticated: boolean
  userRole: string | null
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isLoading: true,
    isAuthenticated: false,
    userRole: null
  })
  const navigate = useNavigate()

  const getToken = (): string | null => {
    return localStorage.getItem('token')
  }

  const getUserId = (): string | null => {
    return localStorage.getItem('userId')
  }

  const fetchUserRole = async (token: string, userRoleId: string | undefined): Promise<string | null> => {
    try {
      if (!userRoleId) {
        console.log('No roleId found for user, defaulting to user')
        return 'user'
      }

      const response = await fetch(`${API_URL}/roles`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      if (response.ok) {
        const roles: Role[] = await response.json()
        console.log('Fetched roles:', roles)
        console.log('User roleId:', userRoleId)

        // Buscar el rol del usuario comparando IDs
        const userRole = roles.find(role => role.id === userRoleId)

        if (userRole) {
          console.log('Found user role:', userRole)
          // Convertir el nombre del rol a lowercase para comparación
          const roleName = userRole.name.toLowerCase()
          return roleName === 'admin' || roleName === 'administrator' ? 'admin' : 'user'
        } else {
          console.log('Role not found for roleId:', userRoleId)
          return 'user' // Default role
        }
      } else {
        console.error('Failed to fetch roles:', response.statusText)
        return 'user' // Default role
      }
    } catch (error) {
      console.error('Error fetching user role:', error)
      return 'user' // Default role
    }
  }

  const setToken = (token: string): void => {
    localStorage.setItem('token', token)
    setAuthState(prev => ({
      ...prev,
      token,
      isAuthenticated: true
    }))
  }

  const removeToken = (): void => {
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
    setAuthState({
      user: null,
      token: null,
      isLoading: false,
      isAuthenticated: false,
      userRole: null
    })
  }

  const fetchUser = async (token: string): Promise<User | null> => {
    try {
      const userId = getUserId()

      if (!userId) {
        console.error('No userId found in localStorage')
        removeToken()
        return null
      }

      const response = await fetch(`${API_URL}/users/${userId}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      if (response.ok) {
        const userData = await response.json()
        return userData
      } else if (response.status === 401) {
        // Token expirado o inválido
        removeToken()
        return null
      } else {
        throw new Error('Error al obtener datos del usuario')
      }
    } catch (error) {
      console.error('Error fetching user:', error)
      removeToken()
      return null
    }
  }

  const logout = (): void => {
    removeToken()
    navigate('/')
  }

  useEffect(() => {
    const initAuth = async () => {
      const token = getToken()
      const userId = getUserId()
      console.log('useAuth initAuth - token found:', !!token, 'userId found:', !!userId)

      if (token && userId) {
        const userData = await fetchUser(token)
        console.log('useAuth initAuth - userData:', userData)
        if (userData) {
          const userRole = await fetchUserRole(token, userData.roleId)
          console.log('useAuth initAuth - userRole:', userRole)
          setAuthState({
            user: userData,
            token,
            isLoading: false,
            isAuthenticated: true,
            userRole
          })
        } else {
          setAuthState({
            user: null,
            token: null,
            isLoading: false,
            isAuthenticated: false,
            userRole: null
          })
        }
      } else {
        setAuthState(prev => ({
          ...prev,
          isLoading: false,
          isAuthenticated: false
        }))
      }
    }

    initAuth()
  }, [])

  const updateUser = async (updates: Partial<User>): Promise<User | null> => {
    if (!authState.token || !authState.user) {
      console.error('No token or user found for update')
      return null
    }

    try {
      const response = await fetch(`${API_URL}/users/${authState.user.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authState.token}`
        },
        body: JSON.stringify(updates)
      })

      if (response.ok) {
        const updatedUser = await response.json()
        setAuthState(prev => ({
          ...prev,
          user: updatedUser
        }))
        return updatedUser
      } else {
        console.error('Failed to update user:', response.statusText)
        return null
      }
    } catch (error) {
      console.error('Error updating user:', error)
      return null
    }
  }

  const getAllUsers = async (): Promise<User[] | null> => {
    if (!authState.token) {
      console.error('No token found for fetching users')
      return null
    }

    try {
      const response = await fetch(`${API_URL}/users`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authState.token}`
        }
      })

      if (response.ok) {
        const users = await response.json()
        return users
      } else {
        console.error('Failed to fetch users:', response.statusText)
        return null
      }
    } catch (error) {
      console.error('Error fetching users:', error)
      return null
    }
  }

  const deleteUser = async (userId: string): Promise<boolean> => {
    if (!authState.token) {
      console.error('No token found for deleting user')
      return false
    }

    console.log('deleteUser - Starting deletion for userId:', userId)
    console.log('deleteUser - Using token:', authState.token ? 'Token available' : 'No token')

    try {
      const url = `${API_URL}/users/${userId}`
      console.log('deleteUser - Making DELETE request to:', url)

      const response = await fetch(url, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authState.token}`
        }
      })

      console.log('deleteUser - Response status:', response.status)
      console.log('deleteUser - Response ok:', response.ok)

      if (response.ok) {
        console.log('User deleted successfully')
        return true
      } else {
        const errorText = await response.text()
        console.error('Failed to delete user:', {
          status: response.status,
          statusText: response.statusText,
          errorBody: errorText
        })
        return false
      }
    } catch (error) {
      console.error('Error deleting user:', error)
      return false
    }
  }

  const updateUserById = async (userId: string, updates: Partial<User>): Promise<User | null> => {
    if (!authState.token) {
      console.error('No token found for updating user')
      return null
    }

    console.log('updateUserById - Starting update for userId:', userId)
    console.log('updateUserById - Updates:', updates)

    try {
      const url = `${API_URL}/users/${userId}`
      console.log('updateUserById - Making PATCH request to:', url)

      const response = await fetch(url, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authState.token}`
        },
        body: JSON.stringify(updates)
      })

      console.log('updateUserById - Response status:', response.status)
      console.log('updateUserById - Response ok:', response.ok)

      if (response.ok) {
        const updatedUser = await response.json()
        console.log('User updated successfully:', updatedUser)
        return updatedUser
      } else {
        const errorText = await response.text()
        console.error('Failed to update user:', {
          status: response.status,
          statusText: response.statusText,
          errorBody: errorText
        })
        return null
      }
    } catch (error) {
      console.error('Error updating user:', error)
      return null
    }
  }

  const getUserById = async (userId: string): Promise<User | null> => {
    if (!authState.token) {
      console.error('No token found for fetching user')
      return null
    }

    try {
      const response = await fetch(`${API_URL}/users/${userId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authState.token}`
        }
      })

      if (response.ok) {
        const userData = await response.json()
        return userData
      } else {
        console.error('Failed to fetch user:', response.statusText)
        return null
      }
    } catch (error) {
      console.error('Error fetching user:', error)
      return null
    }
  }

  const getRoles = async (): Promise<Role[] | null> => {
    if (!authState.token) {
      console.error('No token found for fetching roles')
      return null
    }

    try {
      const response = await fetch(`${API_URL}/roles`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authState.token}`
        }
      })

      if (response.ok) {
        const roles = await response.json()
        console.log('Fetched roles:', roles)
        return roles
      } else {
        console.error('Failed to fetch roles:', response.statusText)
        return null
      }
    } catch (error) {
      console.error('Error fetching roles:', error)
      return null
    }
  }

  const createUser = async (userData: {
    name: string
    email: string
    password: string
    verified: boolean
    telephone: string
    roleId: string
  }): Promise<User | null> => {
    if (!authState.token) {
      console.error('No token found for creating user')
      return null
    }

    console.log('createUser - Starting creation with data:', userData)

    try {
      const url = `${API_URL}/users`
      console.log('createUser - Making POST request to:', url)

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authState.token}`
        },
        body: JSON.stringify(userData)
      })

      console.log('createUser - Response status:', response.status)
      console.log('createUser - Response ok:', response.ok)

      if (response.ok) {
        const newUser = await response.json()
        console.log('User created successfully:', newUser)
        return newUser
      } else {
        const errorText = await response.text()
        console.error('Failed to create user:', {
          status: response.status,
          statusText: response.statusText,
          errorBody: errorText
        })
        return null
      }
    } catch (error) {
      console.error('Error creating user:', error)
      return null
    }
  }

  return {
    user: authState.user,
    token: authState.token,
    isLoading: authState.isLoading,
    isAuthenticated: authState.isAuthenticated,
    userRole: authState.userRole,
    setToken,
    getAllUsers,
    deleteUser,
    updateUserById,
    getUserById,
    getRoles,
    createUser,
    logout,
    fetchUser: () => authState.token ? fetchUser(authState.token) : null,
    updateUser,
    refreshUserRole: () => authState.token && authState.user ? fetchUserRole(authState.token, authState.user.roleId) : null
  }
}
