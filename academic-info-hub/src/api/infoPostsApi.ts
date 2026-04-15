import api from '@/api/http'

export const createPost = (data: InfoPostForm) => {
  return api.post('/InfoPosts', data)
}

export const updatePost = (id: number, data: InfoPostForm) => {
  return api.put(`/InfoPosts/${id}`, data)
}

export const deletePost = (id: number) => {
  return api.delete(`/InfoPosts/${id}`)
}

/* =========================
   MODELOS
========================= */

export interface InfoImage {
  id: number
  imageUrl: string
}

export interface InfoPost {
  id: number
  title: string
  summary?: string
  content: string
  category: string
  imageUrl?: string // 👈 AQUI
  externalUrl?: string
  hasExternalRedirect: boolean
  isActive: boolean
  createdAt: string
  updatedAt?: string
}

export interface InfoPostDetail extends InfoPost {
  images: InfoImage[]
}

export interface InfoPostForm {
  title: string
  summary?: string
  content: string
  category: string
  externalUrl?: string
  hasExternalRedirect: boolean
  isActive: boolean
}

/* =========================
   PÚBLICO (FEED)
========================= */

// FEED
export const getFeed = async (): Promise<InfoPost[]> => {
  const res = await api.get<InfoPost[]>('/InfoPosts')
  return res.data
}

// DETALLE
export const getPostDetail = async (id: number): Promise<InfoPostDetail> => {
  const res = await api.get<InfoPostDetail>(`/InfoPosts/${id}`)
  return res.data
}

/* =========================
   ADMIN
========================= */

// CREATE

// UPDATE

// UPLOAD IMAGE
export const uploadImage = async (postId: number, file: File) => {
  const form = new FormData()
  form.append('file', file)

  const res = await api.post(`/InfoPosts/${postId}/images`, form)
  return res.data
}

// DELETE IMAGE
export const deleteImage = async (id: number) => {
  await api.delete(`/InfoImages/${id}`)
}
