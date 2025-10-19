// Простая реализация authAPI на базе localStorage.
// Если у вас есть реальный backend — замените эти функции (используйте fetch/axios).
const USERS_KEY = 'mock_users'

export default {
  async register(email, password) {
    email = String(email).toLowerCase()
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    if (users.find(u => u.email === email)) {
      throw new Error('Такой email уже зарегистрирован')
    }
    users.push({ email, password })
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    // имитируем задержку сети
    await new Promise(r => setTimeout(r, 300))
    return { ok: true }
  },
  async login(email, password) {
    email = String(email).toLowerCase()
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    const user = users.find(u => u.email === email && u.password === password)
    await new Promise(r => setTimeout(r, 300))
    if (!user) {
      throw new Error('Неверный email или пароль')
    }
    return { email: user.email }
  }
}
