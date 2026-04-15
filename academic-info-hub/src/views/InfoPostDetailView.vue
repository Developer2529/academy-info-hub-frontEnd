<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getPostDetail } from '@/api/infoPostsApi'
import type { InfoPostDetail } from '@/api/infoPostsApi'

// const API_URL = import.meta.env.VITE_API_URL
const route = useRoute()
const router = useRouter()
const post = ref<InfoPostDetail | null>(null)


const formatDate = (dateString?: string) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })
}


onMounted(async () => {
    isLoading.value = true
    try {
        post.value = await getPostDetail(Number(route.params.id))
    } finally {
        isLoading.value = false
    }
})


// ... tus otros imports
const isLoading = ref(true)

// --- AÑADE ESTA LÍNEA ---
const selectedImage = ref<string | null>(null)
// ------------------------


// Define la base de tus archivos (tu dominio sin /api)
const FILES_BASE_URL = 'https://naxxent.sytes.net'

const getFullImageUrl = (path: string) => {
    if (!path) return '';

    // 1. Si ya es una URL completa (empieza con http), la dejamos igual
    if (path.startsWith('http')) return path;

    // 2. Limpiamos el path: eliminamos '/api' si el backend lo guardó así
    // porque Nginx ahora sirve los archivos directamente desde /uploads/
    let cleanPath = path.replace('/api', '');

    // 3. Nos aseguramos de que el path empiece con una sola barra /
    if (!cleanPath.startsWith('/')) {
        cleanPath = '/' + cleanPath;
    }

    // Retorna la unión limpia: https://naxxent.sytes.net/uploads/...
    return `${FILES_BASE_URL}${cleanPath}`.replace('//uploads', '/uploads');
}

const openImage = (path: string) => {
    selectedImage.value = getFullImageUrl(path);
}
</script>

<template>
    <div class="min-h-screen bg-linear-to-br from-slate-50 to-blue-50 ">
        <!-- Loading State -->
        <div v-if="isLoading" class="flex items-center justify-center min-h-screen">
            <div class="text-center space-y-4">
                <div
                    class="inline-block w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin">
                </div>
                <p class="text-slate-600 font-semibold text-lg">Cargando publicación...</p>
            </div>
        </div>

        <!-- Post Content -->
        <div v-else-if="post" class="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            <!-- Back Button -->
            <button @click="router.back()"
                class="mb-6 inline-flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-blue-600 font-medium transition-all duration-200 hover:gap-3">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Volver
            </button>

            <article class="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">

                <!-- Header Section -->
                <div
                    class="relative bg-linear-to-r from-blue-600 via-blue-700 to-purple-600 px-6 sm:px-10 py-12 sm:py-16">
                    <div class="absolute inset-0 bg-black/10"></div>
                    <div class="relative z-10 max-w-4xl">
                        <!-- Category Badge -->
                        <div
                            class="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full mb-6 border border-white/30">
                            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                    d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
                            </svg>
                            <span class="text-white text-sm font-bold uppercase tracking-wide">{{ post.category
                            }}</span>
                        </div>

                        <!-- Title -->
                        <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                            {{ post.title }}
                        </h1>

                        <!-- Summary -->
                        <p v-if="post.summary" class="text-lg text-white/90 leading-relaxed max-w-3xl">
                            {{ post.summary }}
                        </p>

                        <!-- Meta Info -->
                        <div class="flex flex-wrap items-center gap-6 mt-8 text-white/80 text-sm">
                            <div class="flex items-center gap-2">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span>{{ formatDate(post.createdAt) }}</span>
                            </div>
                            <div v-if="post.updatedAt && post.updatedAt !== post.createdAt"
                                class="flex items-center gap-2">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                <span>Actualizado: {{ formatDate(post.updatedAt) }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Content Section -->
                <div class="px-6 sm:px-10 py-12">
                    <div v-html="post.content"
                        class="prose prose-lg prose-slate max-w-none 
                               prose-headings:font-bold prose-headings:text-slate-900 prose-headings:mb-4
                               prose-p:text-slate-700 prose-p:leading-relaxed prose-p:mb-4
                               prose-a:text-blue-600 prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
                               prose-strong:text-slate-900 prose-strong:font-bold
                               prose-ul:my-6 prose-ol:my-6
                               prose-li:text-slate-700
                               prose-img:rounded-xl prose-img:shadow-lg
                               prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:pl-4 prose-blockquote:italic" />
                </div>

                <!-- External Link (si existe) -->
                <div v-if="post.externalUrl" class="px-6 sm:px-10 pb-8">
                    <div class="bg-linear-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
                        <div class="flex items-start gap-4">
                            <div class="flex shrink-0">
                                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                            </div>
                            <div class="flex-1">
                                <h3 class="text-lg font-bold text-slate-900 mb-2">Enlace Externo</h3>
                                <p class="text-slate-600 text-sm mb-4">Visita el recurso original para más información
                                </p>
                                <a :href="post.externalUrl" target="_blank" rel="noopener noreferrer"
                                    class="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg">
                                    <span>Visitar Enlace</span>
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Images Gallery -->
                <div v-if="post.images && post.images.length" class="px-6 sm:px-10 pb-12">
                    <div class="border-t border-slate-200 pt-10">
                        <div class="flex items-center gap-3 mb-8">
                            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <h2 class="text-xl font-bold text-slate-900">Galería de Imágenes</h2>
                            <span class="ml-auto text-xs text-slate-500 font-medium bg-slate-100 px-2 py-1 rounded-md">
                                {{ post.images.length }} {{ post.images.length === 1 ? 'imagen' : 'imágenes' }}
                            </span>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div v-for="(img, index) in post.images" :key="img.id" @click="openImage(img.imageUrl)"
                                class="cursor-pointer group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 bg-slate-100 border border-slate-200">

                                <img :src="getFullImageUrl(img.imageUrl)" @click="openImage(img.imageUrl)"
                                    :alt="`Imagen ${index + 1}`"
                                    class="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    loading="lazy" />

                                <div
                                    class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div class="bg-white/20 backdrop-blur-md p-2 rounded-full">
                                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor"
                                            viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Transition name="fade">
                        <div v-if="selectedImage"
                            class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 cursor-zoom-out"
                            @click="selectedImage = null">
                            <button class="absolute top-5 right-5 text-white/70 hover:text-white transition-colors">
                                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                            <img :src="selectedImage"
                                class="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl" @click.stop />
                        </div>
                    </Transition>
                </div>
                <!-- Footer -->
                <div class="bg-linear-to-r from-slate-50 to-blue-50 px-6 sm:px-10 py-8 border-t border-slate-200">
                    <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <button @click="router.back()"
                            class="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-slate-300 text-slate-700 hover:text-blue-600 hover:border-blue-600 font-semibold rounded-lg transition-all duration-200 shadow-sm hover:shadow-md">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Volver a la lista
                        </button>

                        <div class="flex flex-col sm:flex-row items-center gap-4 text-sm text-slate-600">
                            <div class="flex items-center gap-2">
                                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                </svg>
                                <span class="font-medium">{{ post.category }}</span>
                            </div>
                            <div class="hidden sm:block w-1 h-1 rounded-full bg-slate-400"></div>
                            <div class="flex items-center gap-2">
                                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor"
                                    viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>Publicado el {{ new Date(post.createdAt).toLocaleDateString('es-ES') }}</span>
                            </div>
                        </div>
                    </div>
                </div>

            </article>
        </div>

        <!-- Error State -->
        <div v-else class="flex items-center justify-center min-h-screen">
            <div class="text-center space-y-4">
                <div class="text-6xl">😕</div>
                <h2 class="text-2xl font-bold text-slate-800">Post no encontrado</h2>
                <p class="text-slate-600">Lo sentimos, no pudimos cargar esta publicación.</p>
                <button @click="router.back()"
                    class="mt-4 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                    Volver
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped>
/* Animación del spinner */
@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

.animate-spin {
    animation: spin 1s linear infinite;
}

/* Mejoras adicionales para el contenido HTML */
:deep(.prose) {
    color: #334155;
}

:deep(.prose h1) {
    font-size: 2.25rem;
    margin-top: 2rem;
    margin-bottom: 1rem;
}

:deep(.prose h2) {
    font-size: 1.875rem;
    margin-top: 1.75rem;
    margin-bottom: 0.875rem;
}

:deep(.prose h3) {
    font-size: 1.5rem;
    margin-top: 1.5rem;
    margin-bottom: 0.75rem;
}

:deep(.prose code) {
    background: #f1f5f9;
    padding: 0.2rem 0.4rem;
    border-radius: 0.25rem;
    font-size: 0.875em;
    color: #e11d48;
}

:deep(.prose pre) {
    background: #1e293b;
    color: #f1f5f9;
    padding: 1rem;
    border-radius: 0.5rem;
    overflow-x: auto;
}

/* Animación suave para el modal */
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

/* Cursor especial para indicar que se puede cerrar */
.cursor-zoom-out {
    cursor: zoom-out;
}

/* --- AÑADE ESTO PARA LAS LISTAS Y NEGRI TAS --- */

/* Fuerza los puntos en listas desordenadas */
:deep(.prose ul) {
    list-style-type: disc !important;
    padding-left: 1.625rem !important;
    margin-top: 1.25rem !important;
    margin-bottom: 1.25rem !important;
}

/* Fuerza los números en listas ordenadas */
:deep(.prose ol) {
    list-style-type: decimal !important;
    padding-left: 1.625rem !important;
    margin-top: 1.25rem !important;
    margin-bottom: 1.25rem !important;
}

:deep(.prose li) {
    display: list-item !important;
    margin-top: 0.5rem !important;
    margin-bottom: 0.5rem !important;
}

/* Asegura que las negritas se vean (Tailwind a veces las pone muy delgadas) */
:deep(.prose strong) {
    font-weight: 700 !important;
    color: #0f172a; /* Slate 900 */
}

/* Color de las viñetas/números para que combine con tu diseño azul */
:deep(.prose ul li::marker),
:deep(.prose ol li::marker) {
    color: #2563eb; /* Blue 600 */
}
</style>