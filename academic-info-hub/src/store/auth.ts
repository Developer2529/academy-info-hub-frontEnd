import { ref } from 'vue'

export const isAuthenticated = ref(!!localStorage.getItem('token'))

export function login(token: string) {
  localStorage.setItem('token', token)
  isAuthenticated.value = true
}

export function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('username')
  localStorage.removeItem('role')
  isAuthenticated.value = false
}
