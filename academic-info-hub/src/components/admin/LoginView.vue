<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/api/authApi'

const router = useRouter()
const username = ref('')
const password = ref('')
const error = ref('')

const submit = async () => {
    try {
        await login(username.value, password.value)
        router.push('/admin/posts')
    } catch {
        alert('Credenciales incorrectas')
    }
}


</script>

<template>
    <div class="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 to-slate-100 px-4">
        <div class="w-full max-w-md">
            <div class="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 space-y-6">
                <div class="text-center space-y-2">
                    <div
                        class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-blue-500 to-blue-600 shadow-lg mb-2">
                        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h1 class="text-2xl font-bold text-slate-900">Admin Login</h1>
                    <p class="text-sm text-slate-500">Ingresa tus credenciales para continuar</p>
                </div>

                <div class="space-y-4">
                    <div class="space-y-2">
                        <label class="block text-sm font-medium text-slate-700">Usuario</label>
                        <input v-model="username" placeholder="Ingresa tu usuario"
                            class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 outline-none transition-all duration-200 placeholder:text-slate-400" />
                    </div>

                    <div class="space-y-2">
                        <label class="block text-sm font-medium text-slate-700">Contraseña</label>
                        <input v-model="password" type="password" placeholder="Ingresa tu contraseña"
                            class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 outline-none transition-all duration-200 placeholder:text-slate-400" />
                    </div>

                    <button @click="submit"
                        class="w-full px-6 py-3 bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
                        Entrar
                    </button>

                    <div v-if="error" class="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <svg class="w-5 h-5 text-red-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clip-rule="evenodd" />
                        </svg>
                        <p class="text-sm text-red-700 font-medium">{{ error }}</p>
                    </div>
                </div>
            </div>

            <p class="text-center text-sm text-slate-500 mt-6">
                © 2025 Admin Panel. Todos los derechos reservados.
            </p>
        </div>
    </div>
</template>