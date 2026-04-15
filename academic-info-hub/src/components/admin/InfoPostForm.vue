<script setup lang="ts">
import { reactive, watch } from 'vue'
import type { InfoPostForm } from '@/api/infoPostsApi'


const props = defineProps<{
    modelValue: InfoPostForm
}>()

const emit = defineEmits<{
    (e: 'submit', value: InfoPostForm): void
}>()

// estado local del formulario
const form = reactive<InfoPostForm>({
    title: '',
    summary: '',
    content: '',
    category: '',
    externalUrl: '',
    hasExternalRedirect: false,
    isActive: true
})

// sincroniza cuando el padre carga datos (editar)
watch(
    () => props.modelValue,
    (newValue) => {
        if (!newValue) return
        Object.assign(form, newValue)
    },
    { immediate: true, deep: true }
)

import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'; // Estilo visual "Snow"

// Tu objeto reactive para el post
// const post = ref({
//     title: '',
//     content: '', // Aquí Quill guardará el HTML
//     category: ''
// })

// Opciones básicas del editor (puedes añadir más botones si quieres)
const editorOptions = {
    theme: 'snow',
    placeholder: 'Escribe el contenido del boletín aquí...',
    modules: {
        toolbar: [
            ['bold', 'italic', 'underline'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            [{ 'header': [1, 2, 3, false] }],
            ['clean'] // botón para quitar formato
        ]
    }
}
</script>



<template>
    <form @submit.prevent="emit('submit', form)"
        class="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-200 p-8 space-y-6">
        <!-- Título -->
        <div class="space-y-2">
            <label class="block text-sm font-semibold text-slate-700">
                Título del Post
                <span class="text-red-500">*</span>
            </label>
            <input v-model="form.title" placeholder="Ingresa un título atractivo"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 outline-none transition-all duration-200 placeholder:text-slate-400 text-slate-900 font-medium" />
        </div>

        <!-- Resumen -->
        <div class="space-y-2">
            <label class="block text-sm font-semibold text-slate-700">
                Resumen
            </label>
            <textarea v-model="form.summary" placeholder="Escribe un resumen breve del contenido" rows="3"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 outline-none transition-all duration-200 placeholder:text-slate-400 resize-none" />
        </div>

        <!-- Contenido -->
        <div class="space-y-2">
            <label class="block text-sm font-semibold text-slate-700">
                Contenido
                <span class="text-red-500">*</span>
            </label>
            <!-- <textarea v-model="form.content" placeholder="Escribe el contenido completo del post" rows="8"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 outline-none transition-all duration-200 placeholder:text-slate-400 resize-none" /> -->
            <div class="space-y-2">
                <label class="block text-sm font-bold text-slate-700">Contenido del Post</label>

                <div class="bg-white">
                    <QuillEditor v-model:content="form.content" contentType="html" :options="editorOptions"
                        class="min-h-75 border-slate-200 rounded-b-xl" />
                </div>
            </div>

        </div>

        <!-- Grid de 2 columnas para Categoría y URL -->
        <div class="grid md:grid-cols-2 gap-6">
            <!-- Categoría -->
            <div class="space-y-2">
                <label class="block text-sm font-semibold text-slate-700">
                    Categoría
                </label>
                <input v-model="form.category" placeholder="Ej: Noticias, Tutoriales"
                    class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 outline-none transition-all duration-200 placeholder:text-slate-400" />
            </div>

            <!-- URL Externa -->
            <div class="space-y-2">
                <label class="block text-sm font-semibold text-slate-700">
                    URL Externa
                </label>
                <input v-model="form.externalUrl" placeholder="https://ejemplo.com" type="url"
                    class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 outline-none transition-all duration-200 placeholder:text-slate-400" />
            </div>
        </div>

        <!-- Checkboxes -->
        <div class="bg-slate-50 rounded-xl p-6 space-y-4 border border-slate-200">
            <h3 class="text-sm font-semibold text-slate-700 mb-3">Configuración</h3>

            <label class="flex items-center gap-3 cursor-pointer group">
                <div class="relative">
                    <input type="checkbox" v-model="form.hasExternalRedirect" class="peer sr-only" />
                    <div
                        class="w-11 h-6 bg-slate-300 rounded-full peer-checked:bg-blue-600 transition-all duration-200">
                    </div>
                    <div
                        class="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all duration-200 peer-checked:translate-x-5">
                    </div>
                </div>
                <div>
                    <span class="text-sm font-medium text-slate-700 group-hover:text-slate-900">Redirección
                        Externa</span>
                    <p class="text-xs text-slate-500">Redirigir a la URL externa al hacer clic</p>
                </div>
            </label>

            <label class="flex items-center gap-3 cursor-pointer group">
                <div class="relative">
                    <input type="checkbox" v-model="form.isActive" class="peer sr-only" />
                    <div
                        class="w-11 h-6 bg-slate-300 rounded-full peer-checked:bg-green-600 transition-all duration-200">
                    </div>
                    <div
                        class="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all duration-200 peer-checked:translate-x-5">
                    </div>
                </div>
                <div>
                    <span class="text-sm font-medium text-slate-700 group-hover:text-slate-900">Post Activo</span>
                    <p class="text-xs text-slate-500">Publicar y hacer visible el post</p>
                </div>
            </label>
        </div>

        <!-- Botón Guardar -->
        <div class="pt-4">
            <button type="submit"
                class="w-full px-6 py-4 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                Guardar Post
            </button>
        </div>
    </form>
</template>

<style scoped>
/* Ajuste para que el editor no se vea "roto" con Tailwind */
:deep(.ql-toolbar) {
    border-top-left-radius: 0.75rem;
    border-top-right-radius: 0.75rem;
    border-color: #e2e8f0;
    /* slate-200 */
}

:deep(.ql-container) {
    border-bottom-left-radius: 0.75rem;
    border-bottom-right-radius: 0.75rem;
    border-color: #e2e8f0;
    /* slate-200 */
    font-family: inherit;
}
</style>