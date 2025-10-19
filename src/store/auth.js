import { defineStore } from 'pinia'
import authAPI from '../api/authAPI'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null')
  }),
  getters: {
    isAuthenticated: (state) => !!state.user
  },
  actions: {
    async register(email, password) {
      // authAPI.register должен бросить ошибку, если регистрация невозможна
      await authAPI.register(email, password)
    },
    async login(email, password) {
      const user = await authAPI.login(email, password)
      this.user = user
      localStorage.setItem('user', JSON.stringify(user))
    },
    logout() {
      this.user = null
      localStorage.removeItem('user')
    }
  }
})
