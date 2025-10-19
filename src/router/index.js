import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import DashboardView from '../views/DashboardView.vue'
import { useAuthStore } from '../store/auth'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginView },
  { path: '/register', component: RegisterView },
  { path: '/dashboard', component: DashboardView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  if (to.path === '/dashboard' && !auth.isAuthenticated) {
    return next('/login')
  }
  if ((to.path === '/login' || to.path === '/register') && auth.isAuthenticated) {
    // если уже авторизован, перенаправляем на dashboard
    return next('/dashboard')
  }
  next()
})

export default router
