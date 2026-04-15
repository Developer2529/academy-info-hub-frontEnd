<script setup lang="ts">
import { uploadImage } from '@/api/infoPostsApi'

const props = defineProps<{
    postId: number
}>()

const handleUpload = async (e: Event) => {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (!file) return

    await uploadImage(props.postId, file)
    alert('Imagen subida')
}
</script>

<template>
    <input type="file" @change="handleUpload" />
</template>
