<template>
  <div class="admin-layout">
    <AdminSidebar />

    <div class="main">
      <AdminHeader />

      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import AdminSidebar from '@/components/admin/AdminSidebar.vue'
import AdminHeader from '@/components/admin/AdminHeader.vue'
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
}

/* Columna derecha */
.main {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #f9fafb;
}

/* Área donde cambian las vistas */
.content {
  padding: 2rem;
  flex: 1;
  overflow-y: auto;
}
</style>
