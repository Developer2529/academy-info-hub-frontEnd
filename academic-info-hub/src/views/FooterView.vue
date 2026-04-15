<script lang="ts" setup>

</script>

<template>
    <footer class="bg-white border-t border-slate-200 mt-auto">
    <div class="max-w-7xl mx-auto px-6 py-10">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        
        <div class="space-y-4 text-center md:text-left">
          <div class="flex items-center justify-center md:justify-start gap-2">
            <span class="text-2xl font-black tracking-tighter text-slate-900">NAXXENT</span>
            <span class="px-2 py-0.5 bg-blue-600 text-white text-[10px] font-bold rounded uppercase">Group</span>
          </div>
          <p class="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
            Potenciando tu futuro a través del dominio del inglés y soluciones tecnológicas innovadoras.
          </p>
        </div>

        <div class="flex flex-col items-center space-y-3">
          <h4 class="text-slate-900 font-bold text-sm uppercase tracking-widest">Nuestras Áreas</h4>
          <div class="flex gap-4">
            <div class="flex flex-col items-center p-3 bg-slate-50 rounded-xl border border-slate-100 w-28">
              <span class="text-xl">📚</span>
              <span class="text-[10px] font-bold text-slate-600 mt-1 uppercase">English</span>
            </div>
            <div class="flex flex-col items-center p-3 bg-slate-50 rounded-xl border border-slate-100 w-28">
              <span class="text-xl">💻</span>
              <span class="text-[10px] font-bold text-slate-600 mt-1 uppercase">Tech</span>
            </div>
          </div>
        </div>

        <div class="flex flex-col items-center md:items-end space-y-4">
          <div class="text-center md:text-right">
            <p class="text-slate-400 text-[10px] uppercase font-bold mb-1">CEO & Lead Developer</p>
            <p class="text-slate-900 font-black text-xl">Richar Sanchez</p>
          </div>
          
          <div class="flex flex-col items-center md:items-end gap-2">
            <a href="tel:+18296706437" 
               class="group flex items-center gap-3 px-4 py-2 bg-blue-50 text-blue-700 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span class="font-bold">829-670-6437</span>
            </a>
            
            <a href="https://wa.me/18296706437" target="_blank"
               class="flex items-center gap-2 text-xs font-bold text-green-600 hover:underline">
               <span>Escríbenos por WhatsApp</span>
               <div class="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></div>
            </a>
          </div>
        </div>
      </div>

      <div class="border-t border-slate-100 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-[11px]">
        <p>© {{ new Date().getFullYear() }} NAXXENT. Todos los derechos reservados.</p>
 
      </div>
    </div>
  </footer>
</template>
