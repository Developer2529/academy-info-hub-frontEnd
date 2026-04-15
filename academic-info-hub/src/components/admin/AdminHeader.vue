<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { logout as authLogout } from '@/store/auth'

const router = useRouter()

const username = ref(localStorage.getItem('username') || 'Admin')

const logout = () => {
    authLogout()              // 🔑 estado reactivo global
    username.value = ''       // 🔑 actualiza el header
    router.push('/admin/login')
}

const goToFeed = () => {
    router.push('/')
}
</script>



<template>
    <header class="header">
        <div class="left">
            <h3>Panel Administrativo</h3>
        </div>

        <div class="right">
            <div class="user">
                <span class="name">👤 {{ username }}</span>
                <!-- <span class="role">🛡️ {{ role }}</span> -->
            </div>

            <button class="feed" @click="goToFeed">
                🌐 Ver Feed
            </button>


            <button class="logout" @click="logout">
                🚪 Salir
            </button>
        </div>
    </header>
</template>



<style scoped>
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background: #1f2937;
    color: white;
    border-bottom: 1px solid #374151;
}

.right {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.user {
    display: flex;
    flex-direction: column;
    font-size: 0.85rem;
    text-align: right;
}

.logout {
    background: #dc2626;
    color: white;
    border: none;
    padding: 0.4rem 0.7rem;
    cursor: pointer;
}

.feed {
    background: #2563eb;
    color: white;
    border: none;
    padding: 0.4rem 0.7rem;
    cursor: pointer;
}
</style>
