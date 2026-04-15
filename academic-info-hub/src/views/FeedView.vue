<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { getFeed, type InfoPost } from '@/api/infoPostsApi'
import InfoPostCard from '@/components//admin/InfoPostCard.vue'
 

const posts = ref<InfoPost[]>([])
const search = ref('')

onMounted(async () => {
    posts.value = await getFeed()
})

// 🔍 filtro inteligente
const filteredPosts = computed(() => {
    if (!search.value) return posts.value

    const q = search.value.toLowerCase()

    return posts.value.filter(post =>
        post.title.toLowerCase().includes(q) ||
        (post.summary?.toLowerCase().includes(q)) ||
        post.category.toLowerCase().includes(q)
    )
})
</script>


<template>
    <div class="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-slate-100">
        <!-- Hero Header -->
        <!-- <div class="bg-linear-to-r from-blue-600 via-blue-700 to-blue-800 shadow-xl">
            <div class="max-w-5xl mx-auto px-6 py-16">
                <div class="text-center space-y-4">
                    <div
                        class="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
                        <svg class="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </svg>
                    </div>
                    <h1 class="text-5xl font-bold text-white tracking-tight">Boletines Académicos Para Uapianos</h1>
                    <p class="text-blue-100 text-lg max-w-2xl mx-auto">
                        Mantente informado con las últimas publicaciones y noticias académicas
                    </p>
                </div>
            </div>
        </div> -->

        <!-- Search Box -->
        <div class="mb-8 pt-6 px-6">
            <div class="relative max-w-xl mx-auto">
                <input :value="search" @input="search = ($event.target as HTMLInputElement).value" type="text"
                    placeholder="Buscar por título, categoría..."
                    class="w-full px-5 py-3 pl-12 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 outline-none transition" />
                <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none"
                    stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M21 21l-4.35-4.35m1.85-5.65a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </div>
        </div>

        <!-- Posts Container -->
        <div class="max-w-5xl mx-auto px-6 py-12">
            <div class="space-y-6 ">
                <InfoPostCard v-for="post in filteredPosts" :key="post.id" :post="post" />
    


                <!-- Empty State -->
                <div v-if="filteredPosts.length === 0" class="text-center py-20">
                    <h3 class="text-xl font-semibold text-slate-700 mb-2">
                        No se encontraron resultados
                    </h3>
                    <p class="text-slate-500">
                        Intenta con otras palabras o categorías
                    </p>
                </div>

            </div>
        </div>

        
    </div>

</template>