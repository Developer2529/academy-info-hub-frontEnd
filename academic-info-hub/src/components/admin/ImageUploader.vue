<script setup lang="ts">
import { ref } from 'vue'
import { uploadImage } from '@/api/infoPostsApi'
import { UploadCloud, CheckCircle2, Loader2 } from 'lucide-vue-next'

const props = defineProps<{
    postId: number
}>()

// Estados para la UI
const isUploading = ref(false)
const isSuccess = ref(false)
const fileName = ref('')

const handleUpload = async (e: Event) => {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (!file) return

    try {
        isUploading.value = true
        fileName.value = file.name
        
        // Tu lógica original de la API
        await uploadImage(props.postId, file)
        
        isSuccess.value = true
        // Resetear el estado de éxito después de 3 segundos
        setTimeout(() => { isSuccess.value = false; fileName.value = '' }, 3000)
    } catch (error) {
        console.log(error);
        
        alert('Error al subir la imagen')
    } finally {
        isUploading.value = false
    }
}
</script>

<template>
    <div class="w-full max-w-sm">
        <label 
            :for="`file-${postId}`" 
            class="relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300"
            :class="[
                isSuccess ? 'border-emerald-500 bg-emerald-50' : 
                isUploading ? 'border-amber-400 bg-amber-50' : 
                'border-slate-300 bg-slate-50 hover:border-[#003366] hover:bg-white'
            ]"
        >
            <div class="flex flex-col items-center justify-center py-4 px-2 text-center">
                <div v-if="isUploading" class="flex flex-col items-center animate-pulse">
                    <Loader2 class="w-8 h-8 text-amber-500 animate-spin mb-2" />
                    <p class="text-[10px] font-black text-amber-700 uppercase">Subiendo archivo...</p>
                </div>

                <div v-else-if="isSuccess" class="flex flex-col items-center">
                    <CheckCircle2 class="w-8 h-8 text-emerald-500 mb-2" />
                    <p class="text-[10px] font-black text-emerald-700 uppercase">¡Listo!</p>
                    <p class="text-[9px] text-emerald-600 truncate max-w-30">{{ fileName }}</p>
                </div>

                <div v-else class="flex flex-col items-center group">
                    <UploadCloud class="w-8 h-8 text-[#003366] mb-2 group-hover:scale-110 transition-transform" />
                    <p class="text-[11px] font-black text-slate-700 uppercase tracking-tighter">
                        Subir Portada
                    </p>
                    <p class="text-[9px] text-slate-400 font-bold mt-1">Click para seleccionar</p>
                </div>
            </div>

            <input 
                :id="`file-${postId}`" 
                type="file" 
                class="hidden" 
                @change="handleUpload" 
                accept="image/*"
                :disabled="isUploading"
            />
        </label>
    </div>
</template>