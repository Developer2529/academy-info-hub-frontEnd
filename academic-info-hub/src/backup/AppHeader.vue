<script setup lang="ts">
import { useRouter } from 'vue-router'
import { isAuthenticated, logout as authLogout } from '@/store/auth'

const router = useRouter()

const goToLogin = () => {
    router.push('/admin/login')
}

const logout = () => {
    authLogout()   // 🔑 reactivo
    router.push('/')
}
</script>


<template>
    <header style="padding: 12px; border-bottom: 1px solid #ddd;">
        <button v-if="!isAuthenticated" @click="goToLogin">
            Admin
        </button>

        <button v-else @click="logout">
            Logout
        </button>
    </header>
</template>
