<template>
  <aside class="sidebar">
    <nav>
      <router-link to="/admin/posts" class="link">
        📄 Posts
      </router-link>

      <router-link to="/admin/posts/new" class="link">
        ➕ Nuevo Post
      </router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 220px;
  background: #111;
  color: white;
  padding: 1rem;
}

.link {
  display: block;
  padding: 0.6rem 0;
  color: white;
  text-decoration: none;
}

.router-link-active {
  font-weight: bold;
  color: #4ade80;
}
</style>
