<template>
  <div class="page">
    <div class="card text-center">
      <h2>Добро пожаловать, {{ userEmail }}!</h2>
      <p style="margin-top:12px">Это простой личный кабинет (имитация).</p>
      <button @click="logout" class="btn" style="background:#dc2626; margin-top:14px">Выйти</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const auth = useAuthStore()
const router = useRouter()
const userEmail = computed(() => auth.user?.email ?? '')

function logout() {
  auth.logout()
  router.push('/login')
}
</script>
