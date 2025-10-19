<template>
  <div class="page">
    <div class="card">
      <h2 class="text-center">Регистрация</h2>

      <form @submit.prevent="onSubmit">
        <label>Email</label>
        <input v-model="email" class="input" type="email" placeholder="you@example.com" />
        <div v-if="errors.email" class="error">{{ errors.email }}</div>

        <label class="mt-2">Пароль</label>
        <input v-model="password" class="input" type="password" placeholder="Минимум 6 символов" />
        <div v-if="errors.password" class="error">{{ errors.password }}</div>

        <label class="mt-2">Повторите пароль</label>
        <input v-model="confirm" class="input" type="password" />
        <div v-if="errors.confirm" class="error">{{ errors.confirm }}</div>

        <button class="btn" type="submit">Зарегистрироваться</button>
      </form>

      <p class="text-center" style="margin-top:10px">
        Уже есть аккаунт?
        <router-link class="link" to="/login">Войти</router-link>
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
const confirm = ref('')
const errors = ref({})
const router = useRouter()
const auth = useAuthStore()

function validate() {
  errors.value = {}
  const em = String(email.value || '').trim()
  if (!em) errors.value.email = 'Email обязателен'
  else if (!/^\S+@\S+\.\S+$/.test(em)) errors.value.email = 'Неверный формат email'
  if (!password.value) errors.value.password = 'Пароль обязателен'
  else if (password.value.length < 6) errors.value.password = 'Минимум 6 символов'
  if (confirm.value !== password.value) errors.value.confirm = 'Пароли не совпадают'
  return Object.keys(errors.value).length === 0
}

async function onSubmit() {
  if (!validate()) return
  try {
    await auth.register(email.value, password.value)
    alert('Регистрация успешна')
    router.push('/login')
  } catch (e) {
    // показать под полем или окно
    errors.value.email = e.message || 'Ошибка регистрации'
  }
}
</script>
