<template>
  <footer class="footer bg-primary-950 text-neutral-400 py-16 border-t border-primary-900">
    <AppContainer class="px-6 md:px-8">
      <div class="flex flex-col lg:flex-row gap-12 lg:gap-8 justify-between mb-16">
        
        <div class="lg:max-w-xs flex flex-col gap-6">
          <a href="#" class="logo flex items-center gap-2">
            <span class="text-secondary-400">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </span>
            <span class="font-heading font-bold text-2xl text-white tracking-tight">Zenith</span>
          </a>
          <p class="text-sm leading-relaxed">
            La plataforma financiera integral para gestionar, ahorrar e invertir tu patrimonio con tecnologia de clase mundial.
          </p>
          <div class="flex gap-4">
            <a href="#" class="social-link" aria-label="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" class="social-link" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" class="social-link" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-16">
          <div v-for="(section, key) in footerLinks" :key="key" class="flex flex-col gap-4">
            <h4 class="font-heading font-semibold text-white">{{ section.title }}</h4>
            <ul class="flex flex-col gap-3">
              <li v-for="link in section.links" :key="link.label">
                <a :href="link.href" class="text-sm hover:text-white transition-colors duration-200">
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="pt-8 border-t border-primary-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <p>&copy; {{ currentYear }} Zenith Finance Inc. Todos los derechos reservados.</p>
        <div class="flex gap-6">
          <a href="#" class="hover:text-white transition-colors">Privacidad</a>
          <a href="#" class="hover:text-white transition-colors">Terminos</a>
          <a href="#" class="hover:text-white transition-colors">Cookies</a>
        </div>
      </div>
    </AppContainer>
  </footer>
</template>

<script setup>
import { computed } from 'vue';
import { footerLinks } from '../../data/content';
import AppContainer from '../ui/AppContainer.vue';

const currentYear = computed(() => new Date().getFullYear());
</script>

<style scoped>
.social-link {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-primary-900);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-inverse);
  transition: all var(--transition-fast);
}

.social-link:hover {
  background: var(--color-primary-800);
  color: var(--color-secondary-400);
  transform: translateY(-2px);
}
</style>
