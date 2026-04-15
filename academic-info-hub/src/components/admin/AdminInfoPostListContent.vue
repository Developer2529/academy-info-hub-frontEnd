<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/api/http'

interface InfoPost {
    id: number
    title: string
    summary?: string
    content: string
    category: string
    externalUrl?: string
    hasExternalRedirect: boolean
    isActive: boolean
    createdAt: string
    updatedAt?: string
}

const posts = ref<InfoPost[]>([])
const loading = ref(false)
const router = useRouter()

const fetchPosts = async () => {
    loading.value = true
    try {
        const res = await api.get<InfoPost[]>('/InfoPosts')
        posts.value = res.data
    } catch (error) {
        console.error('Error loading posts', error)
    } finally {
        loading.value = false
    }
}

const deletePost = async (id: number) => {
    if (!confirm('¿Seguro que deseas eliminar este post?')) return

    try {
        await api.delete(`/InfoPosts/${id}`)
        posts.value = posts.value.filter(p => p.id !== id)
    } catch (error) {
        console.error('Error deleting post', error)
    }
}

const goToEdit = (id: number) => {
    router.push(`/admin/posts/${id}/edit`)
}

onMounted(fetchPosts)
</script>


<template>
    <div class="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-6">
        <div class="max-w-7xl mx-auto">
            <div class="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
                <!-- Header -->
                <div class="bg-linear-to-r from-blue-600 to-blue-700 px-8 py-6">
                    <div class="flex justify-between items-center">
                        <div>
                            <h1 class="text-3xl font-bold text-white">InfoPosts</h1>
                            <p class="text-blue-100 text-sm mt-1">Gestiona tus publicaciones</p>
                        </div>

                        <!-- nuevo post -->
                        <router-link to="/admin/posts/new"
                            class="inline-flex items-center gap-2 bg-white text-blue-600 px-5 py-2.5 rounded-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M12 4v16m8-8H4" />
                            </svg>
                            Nuevo Post
                        </router-link>
                    </div>
                </div>

                <!-- Loading State -->
                <div v-if="loading" class="flex items-center justify-center py-20">
                    <div class="text-center space-y-4">
                        <div
                            class="inline-block w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin">
                        </div>
                        <p class="text-slate-500 font-medium">Cargando posts...</p>
                    </div>
                </div>

                <!-- Table -->
                <div v-else>
                    <div class="block sm:hidden divide-y divide-slate-200">
                        <div v-for="post in posts" :key="post.id" class="p-6 space-y-4 hover:bg-slate-50 transition-colors">
                            <div class="flex justify-between items-start">
                                <div class="space-y-1">
                                    <h3 class="font-bold text-slate-900 leading-tight">{{ post.title }}</h3>
                                    <span class="inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700">
                                        {{ post.category }}
                                    </span>
                                </div>
                                <span v-if="post.isActive" class="shrink-0 w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                                <span v-else class="shrink-0 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
                            </div>

                            <div class="flex gap-2 pt-2">
                                <button @click="goToEdit(post.id)" 
                                    class="flex-1 flex justify-center items-center gap-2 px-4 py-2.5 bg-amber-500 text-white text-sm font-bold rounded-xl active:scale-95 transition-all">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                    Editar
                                </button>
                                <button @click="deletePost(post.id)" 
                                    class="flex-1 flex justify-center items-center gap-2 px-4 py-2.5 bg-red-600 text-white text-sm font-bold rounded-xl active:scale-95 transition-all">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                    Borrar
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="hidden sm:block overflow-x-auto">
                        <table class="w-full">
                            <thead>
                                <tr class="bg-slate-50 border-b border-slate-200">
                                    <th class="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Título</th>
                                    <th class="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Categoría</th>
                                    <th class="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Estado</th>
                                    <th class="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">Acciones</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-200">
                                <tr v-for="post in posts" :key="post.id" class="hover:bg-slate-50 transition-colors duration-150">
                                    <td class="px-6 py-4 font-medium text-slate-900">{{ post.title }}</td>
                                    <td class="px-6 py-4">
                                        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                                            {{ post.category }}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4">
                                        <span v-if="post.isActive" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                                            <span class="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Activo
                                        </span>
                                        <span v-else class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                                            <span class="w-1.5 h-1.5 bg-red-500 rounded-full"></span> Inactivo
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 text-right">
                                        <div class="flex items-center justify-end gap-2">
                                            <button @click="goToEdit(post.id)" class="px-3 py-1.5 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors">Editar</button>
                                            <button @click="deletePost(post.id)" class="px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">Eliminar</button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div v-if="posts.length === 0" class="px-6 py-16 text-center">
                        <svg class="w-16 h-16 mx-auto text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        <p class="text-slate-500 font-medium">No hay posts registrados</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>