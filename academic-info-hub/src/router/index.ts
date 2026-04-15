import { createRouter, createWebHistory } from 'vue-router'

import MainLayout from '@/layouts/MainLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'

import FeedView from '@/views/FeedView.vue'
import InfoPostDetailView from '@/views/InfoPostDetailView.vue'
import AdminInfoPostList from '@/views/admin/AdminInfoPostList.vue'
import AdminInfoPostForm from '@/views/admin/AdminInfoPostForm.vue'
import AdminLoginView from '@/components/admin/LoginView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    /* =====================
       PUBLIC
    ===================== */
    {
      path: '/',
      component: MainLayout,
      children: [
        { path: '', component: FeedView },
        { path: 'post/:id', component: InfoPostDetailView },
      ],
    },

    /* =====================
       ADMIN LOGIN
    ===================== */
    {
      path: '/admin/login',
      component: AdminLoginView,
    },

    /* =====================
       ADMIN PROTEGIDO
    ===================== */
    {
      path: '/admin',
      component: AdminLayout,
      children: [
        { path: 'posts', component: AdminInfoPostList },
        { path: 'posts/new', component: AdminInfoPostForm },
        { path: 'posts/:id/edit', component: AdminInfoPostForm },
      ],
    },
  ],
})

/* =====================
   GUARD
===================== */
router.beforeEach((to) => {
  if (to.path.startsWith('/admin') && to.path !== '/admin/login') {
    const token = localStorage.getItem('token')
    if (!token) {
      return '/admin/login'
    }
  }
})

export default router
