<script setup lang="ts">
import { reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import InfoPostForm from '@/components/admin/InfoPostForm.vue'
import ImageUploader from '@/components/admin/ImageUploader.vue'
import { createPost, updatePost, getPostDetail } from '@/api/infoPostsApi'
import type { InfoPostForm as Form } from '@/api/infoPostsApi'

const route = useRoute()
const router = useRouter()

const postId = Number(route.params.id)

const form = reactive<Form>({
    title: '',
    summary: '',
    content: '',
    category: '',
    externalUrl: '',
    hasExternalRedirect: false,
    isActive: true
})

onMounted(async () => {
    if (!postId) return

    const data = await getPostDetail(postId)

    Object.assign(form, {
        title: data.title,
        summary: data.summary,
        content: data.content,
        category: data.category,
        externalUrl: data.externalUrl,
        hasExternalRedirect: data.hasExternalRedirect,
        isActive: data.isActive
    })
})

const submit = async (data: Form) => {
    if (postId) {
        await updatePost(postId, data)
    } else {
        await createPost(data)
    }
    router.push('/admin/posts')
}
</script>


<template>
    <div class="max-w-3xl mx-auto p-6">
        <h1 class="text-xl font-bold mb-4">
            {{ postId ? 'Editar Post' : 'Nuevo Post' }}
        </h1>

        <ImageUploader v-if="postId" :postId="postId" />

        <InfoPostForm :model-value="form" @submit="submit" />
    </div>
</template>
