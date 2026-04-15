<script lang="ts" setup>
import { Info, Star, LayoutDashboard, GraduationCap, LibraryBig, HomeIcon, BookOpen, MenuIcon } from 'lucide-vue-next';

</script>

<template>

  <div class="drawer lg:drawer-open">
    <input id="my-drawer-4" type="checkbox" class="drawer-toggle" />
    <div class="drawer-content ">
      <!-- Navbar -->
      <nav class="navbar w-full bg-base-100 border-b border-base-300 sticky top-0 z-50 px-4">
        <div class="flex items-center justify-between w-full">

          <div class="flex flex-col">
            <span class=" font-roboto font-black text-xl bg-linear-to-r from-[#003366] to-indigo-600 bg-clip-text text-transparent">
              Portal Uapiano
            </span>
            <p class="text-[0.75rem] font-roboto font-bold text-slate-500 italic tracking-tight">
              Tu guía definitiva en el camino al título
            </p>
          </div>

          <!-- <a class="text-[#003366] font-bold" href="http://www.uapa.edu.do" target="_blank" rel="noopener noreferrer">UAPA Site</a> -->

          <label for="my-drawer-4" class="btn btn-square btn-ghost lg:hidden hover:bg-slate-100 transition-colors">
            <MenuIcon color="#003366" :size="24" />
          </label>

        </div>
      </nav>
      <!-- Page content here -->
      <div>
        <router-view />
      </div>
    </div>

    <div class="drawer-side is-drawer-close:overflow-visible">
      <label for="my-drawer-4" aria-label="close sidebar" class="drawer-overlay"></label>
      <div
        class=" font-roboto flex min-h-full flex-col items-start bg-base-100 is-drawer-close:w-16 is-drawer-open:w-72 border-r border-base-300 transition-all duration-300">
        <!-- Sidebar content here -->

        <div class="h-16 flex items-center px-4 w-full border-b border-base-300 bg-slate-50">
          <div class="w-8 h-8 bg-[#003366] rounded-lg flex items-center justify-center font-bold text-white text-xs">
            <label for="my-drawer-4" class="btn btn-square btn-ghost hover:bg-slate-100 transition-colors">
              <!-- <PanelRightOpen color="#003366" :size="24" /> -->
              <MenuIcon />
            </label>
          </div>
          <span class="ml-3 font-bold text-[#003366] is-drawer-close:hidden">Menú Académico</span>
        </div>


        <ul class="menu w-full grow p-3 space-y-1">
          <!-- List item -->

          <li>
            <button
              class="is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-4 p-3 hover:bg-slate-100 rounded-xl transition-all group"
              data-tip="Dashboard">
              <HomeIcon color="#003366" :size="22" class="group-hover:scale-110" />
              <span class="is-drawer-close:hidden  text-slate-700 text-[1rem]">Dashboard</span>
            </button>
          </li>
          <li>
            <button
              class="is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-4 p-3 hover:bg-slate-100 rounded-xl transition-all group"
              data-tip="Boletines">
              <Info color="#003366" :size="22" class="group-hover:scale-110 transition-transform" />
              <span class="is-drawer-close:hidden  text-slate-700 text-[1rem]">Boletines</span>
            </button>
          </li>
          <li>
            <button
              class="is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-4 p-3 hover:bg-slate-100 rounded-xl transition-all group"
              data-tip="Directorio Académico">
              <GraduationCap color="#003366" :size="22" class="group-hover:scale-110 transition-transform" />
              <span class="is-drawer-close:hidden  text-slate-700 text-[1rem]">Directorio Académico</span>
            </button>
          </li>
          <li>
            <button
              class="is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-4 p-3 hover:bg-slate-100 rounded-xl transition-all group"
              data-tip="Materias y Programas">
              <LibraryBig color="#003366" :size="22" class="group-hover:scale-110 transition-transform" />
              <span class="is-drawer-close:hidden  text-slate-700 text-[1rem]">Materias y Programas</span>
            </button>
          </li>
          <li>
            <button
              class="is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-4 p-3 hover:bg-slate-100 rounded-xl transition-all group"
              data-tip="Ranking Docente">
              <Star color="#003366" :size="22" class="group-hover:scale-110 transition-transform" />
              <span class="is-drawer-close:hidden  text-slate-700 text-[1rem]">Ranking Docente</span>
            </button>
          </li>
          <li>
            <button
              class="is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-4 p-3 hover:bg-slate-100 rounded-xl transition-all group"
              data-tip="Biblioteca de Recursos">
              <BookOpen color="#003366" :size="22" class="group-hover:scale-110 transition-transform" />
              <span class="is-drawer-close:hidden  text-slate-700 text-[1rem]">Biblioteca de Recursos</span>
            </button>
          </li>
          <li>
            <button
              class="is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-4 p-3 hover:bg-slate-100 rounded-xl transition-all group"
              data-tip="Pensum">
              <LayoutDashboard color="#003366" :size="22" class="group-hover:scale-110 transition-transform" />
              <span class="is-drawer-close:hidden  text-slate-700 text-[1rem]">Pensum</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
