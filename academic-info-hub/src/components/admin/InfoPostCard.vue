<script setup lang="ts">
import { computed } from 'vue'
import { Calendar, ArrowRight, BookOpen, Zap, GraduationCap } from 'lucide-vue-next'

import img1 from '@/assets/img/img4.jpg' // Importas la imagen directamente
 
 

// Definimos la URL de Unsplash como nuestra imagen por defecto
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1510070112810-d4e9a46d9e91?w=800'

const props = defineProps<{
    post: {
        id: number
        title: string
        summary?: string
        category: string
        createdAt: string
        imageUrl?: string
    }
}>()

 
// Priorizamos la imagen que viene de la API, si no existe, usamos la local importada
const displayImage = computed(() => {
    return img1 || DEFAULT_IMAGE
})

// Centralizamos la lógica de colores institucionales y de categoría
const categoryStyle = computed(() => {
    const cat = props.post.category.toLowerCase()
    
    // Categorías oficiales UAPA (Azul Institucional)
    if (cat.includes('academic') || cat.includes('uapa') || cat.includes('boletín')) {
        return { 
            baseColor: '#003366', // Azul UAPA
            lightBg: 'bg-blue-50', 
            textColor: 'text-[#003366]', 
            border: 'border-blue-100',
            icon: BookOpen 
        }
    }
    // Categorías de avisos o tecnología (Púrpura/Indigo)
    if (cat.includes('tech') || cat.includes('aviso') || cat.includes('importante')) {
        return { 
            baseColor: '#6366f1', 
            lightBg: 'bg-indigo-50', 
            textColor: 'text-indigo-600', 
            border: 'border-indigo-100',
            icon: Zap 
        }
    }
    // Categorías de carrera o comunidad (Verde Esmeralda)
    return { 
        baseColor: '#041147', 
        lightBg: 'bg-emerald-50', 
        textColor: 'text-emerald-600', 
        border: 'border-emerald-100',
        icon: GraduationCap 
    }
})

const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
}
</script>

<template>
    <router-link :to="`/post/${post.id}`"
        class="group relative block bg-white rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-slate-100">

        <div class=" font-roboto flex flex-col md:flex-row">
            <div class="relative w-full md:w-64 h-48 md:h-auto overflow-hidden bg-slate-200">
                <div 
                    class="absolute inset-0 opacity-40 z-10 transition-opacity duration-500 group-hover:opacity-60"
                    :style="{ backgroundColor: categoryStyle.baseColor }"
                ></div>

                <img :src="displayImage"  
                    class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

                <div class="absolute inset-0 flex items-center justify-center z-20">
                    <div class="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl transform transition-transform duration-500 group-hover:scale-110">
                        <component :is="categoryStyle.icon" class="text-white w-8 h-8 drop-shadow-lg" />
                    </div>
                </div>
            </div>

            <div class="flex-1 p-6 md:p-8 space-y-4">
                <div class="flex justify-between items-start">
                    <span :class="[
                        'px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-colors duration-300',
                        categoryStyle.lightBg,
                        categoryStyle.textColor,
                        categoryStyle.border
                    ]">
                        {{ post.category }}
                    </span>
                    <div class="flex items-center gap-1.5 text-slate-400 text-xs font-bold">
                        <Calendar :size="14" />
                        {{ formatDate(post.createdAt) }}
                    </div>
                </div>

                <div>
                    <h3 class="text-2xl font-black text-slate-800 transition-colors duration-300 mb-2"
                        :class="`group-hover:${categoryStyle.textColor}`">
                        {{ post.title }}
                    </h3>
                    <p class="text-slate-500 text-sm leading-relaxed line-clamp-2 font-medium">
                        {{ post.summary || 'Sin descripción disponible' }}
                    </p>
                </div>

                <div class="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div class="flex items-center gap-2">
                        <div class="w-8 h-8 rounded-full bg-[#FFCC00] flex items-center justify-center text-[10px] font-black text-[#003366] shadow-sm">
                            NX
                        </div>
                        <span class="text-xs font-black text-slate-600 uppercase tracking-tighter">Naxxent Editorial</span>
                    </div>

                    <div :class="['flex items-center gap-2 font-black text-sm transition-all duration-300', categoryStyle.textColor]">
                        Leer más
                        <ArrowRight :size="18" class="group-hover:translate-x-2 transition-transform" />
                    </div>
                </div>
            </div>
        </div>

        <div 
            class="absolute bottom-0 left-0 w-full h-1.5 transform origin-left transition-transform duration-500 scale-x-0 group-hover:scale-x-100"
            :style="{ backgroundColor: categoryStyle.baseColor }"
        ></div>
    </router-link>
</template>