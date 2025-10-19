<template>
  <div class="page">
    <div class="card">
      <h2 class="text-center">Вход</h2>

      <form @submit.prevent="onSubmit">
        <label>Email</label>
        <input v-model="email" class="input" type="email" placeholder="you@example.com" />
        <div v-if="errors.email" class="error">{{ errors.email }}</div>

        <label class="mt-2">Пароль</label>
        <input v-model="password" class="input" type="password" />
        <div v-if="errors.password" class="error">{{ errors.password }}</div>

        <button class="btn" type="submit">Войти</button>
      </form>

      <p class="text-center" style="margin-top:10px">
        Нет аккаунта?
        <router-link class="link" to="/register">Зарегистрироваться</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const email = ref('')
const password = ref('')
const errors = ref({})
const router = useRouter()
const auth = useAuthStore()

function validate() {
  errors.value = {}
  if (!email.value) errors.value.email = 'Введите email'
  if (!password.value) errors.value.password = 'Введите пароль'
  return Object.keys(errors.value).length === 0
}

async function onSubmit() {
  if (!validate()) return
  try {
    await auth.login(email.value, password.value)
    alert('Добро пожаловать!')
    router.push('/dashboard')
  } catch (e) {
    errors.value.password = e.message || 'Ошибка входа'
  }
}
</script>
