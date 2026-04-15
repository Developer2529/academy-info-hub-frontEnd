<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { getFeed, type InfoPost } from '@/api/infoPostsApi'
import InfoPostCard from '@/components/admin/InfoPostCard.vue'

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
        <div class="bg-linear-to-r from-blue-600 via-blue-700 to-blue-800 shadow-xl">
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
        </div>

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
            <div class="space-y-6">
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
<footer class="bg-white border-t border-slate-200 mt-auto">
    <div class="max-w-7xl mx-auto px-6 py-10">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        
        <div class="space-y-4 text-center md:text-left">
          <div class="flex items-center justify-center md:justify-start gap-2">
            <span class="text-2xl font-black tracking-tighter text-slate-900">NAXXENT</span>
            <span class="px-2 py-0.5 bg-blue-600 text-white text-[10px] font-bold rounded uppercase">Group</span>
          </div>
          <p class="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
            Potenciando tu futuro a través del dominio del inglés y soluciones tecnológicas innovadoras.
          </p>
        </div>

        <div class="flex flex-col items-center space-y-3">
          <h4 class="text-slate-900 font-bold text-sm uppercase tracking-widest">Nuestras Áreas</h4>
          <div class="flex gap-4">
            <div class="flex flex-col items-center p-3 bg-slate-50 rounded-xl border border-slate-100 w-28">
              <span class="text-xl">📚</span>
              <span class="text-[10px] font-bold text-slate-600 mt-1 uppercase">English</span>
            </div>
            <div class="flex flex-col items-center p-3 bg-slate-50 rounded-xl border border-slate-100 w-28">
              <span class="text-xl">💻</span>
              <span class="text-[10px] font-bold text-slate-600 mt-1 uppercase">Tech</span>
            </div>
          </div>
        </div>

        <div class="flex flex-col items-center md:items-end space-y-4">
          <div class="text-center md:text-right">
            <p class="text-slate-400 text-[10px] uppercase font-bold mb-1">CEO & Lead Developer</p>
            <p class="text-slate-900 font-black text-xl">Richar Sanchez</p>
          </div>
          
          <div class="flex flex-col items-center md:items-end gap-2">
            <a href="tel:+18296706437" 
               class="group flex items-center gap-3 px-4 py-2 bg-blue-50 text-blue-700 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span class="font-bold">829-670-6437</span>
            </a>
            
            <a href="https://wa.me/18296706437" target="_blank"
               class="flex items-center gap-2 text-xs font-bold text-green-600 hover:underline">
               <span>Escríbenos por WhatsApp</span>
               <div class="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></div>
            </a>
          </div>
        </div>
      </div>

      <div class="border-t border-slate-100 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-[11px]">
        <p>© {{ new Date().getFullYear() }} NAXXENT. Todos los derechos reservados.</p>
        <!-- <div class="flex items-center gap-6">
          <span class="hover:text-blue-600 cursor-pointer transition-colors">Política de Privacidad</span>
          <span class="hover:text-blue-600 cursor-pointer transition-colors">Términos de Servicio</span>
        </div> -->
      </div>
    </div>
  </footer>
</template>