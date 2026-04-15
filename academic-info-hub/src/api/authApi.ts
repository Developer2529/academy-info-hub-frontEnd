import api from './http'
import { isAuthenticated } from '@/store/auth'

export const login = async (username: string, password: string) => {
  const res = await api.post('/auth/login', {
    username,
    password,
  })

  localStorage.setItem('token', res.data.token)

  // 🔑 ESTA LÍNEA ES LA QUE FALTABA
  isAuthenticated.value = true

  return res.data
}
