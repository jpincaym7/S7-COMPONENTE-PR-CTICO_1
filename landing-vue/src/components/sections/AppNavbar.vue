<template>
  <header class="navbar" :class="{ 'scrolled': isScrolled }">
    <div class="container flex items-center justify-between h-full mx-auto px-6 max-w-[1200px]">
      
      <a href="#" class="logo flex items-center gap-2">
        <span class="logo-icon text-primary-600">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        </span>
        <span class="logo-text text-gradient font-heading font-bold text-xl tracking-tight">Zenith</span>
      </a>

      <nav class="hidden md:flex items-center gap-8">
        <a v-for="link in navLinks" :key="link.label" :href="isHome ? link.href : `/${link.href}`" class="nav-link">
          {{ link.label }}
        </a>
        <router-link to="/design-system" class="nav-link ds-tab">Design System</router-link>
      </nav>

      <button class="md:hidden mobile-toggle" @click="isMobileMenuOpen = !isMobileMenuOpen" aria-label="Toggle menu">
        <span class="line" :class="{ 'line-1-open': isMobileMenuOpen }"></span>
        <span class="line" :class="{ 'line-2-open': isMobileMenuOpen }"></span>
        <span class="line" :class="{ 'line-3-open': isMobileMenuOpen }"></span>
      </button>

    </div>

    <div class="mobile-menu md:hidden" :class="{ 'is-open': isMobileMenuOpen }">
      <nav class="flex flex-col p-6 gap-4">
        <a v-for="link in navLinks" :key="link.label" :href="isHome ? link.href : `/${link.href}`" class="mobile-link" @click="isMobileMenuOpen = false">
          {{ link.label }}
        </a>
        <router-link to="/design-system" class="mobile-link ds-tab" @click="isMobileMenuOpen = false">
          Design System
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { navLinks } from '../../data/content';

const route = useRoute();
const isHome = computed(() => route.path === '/');

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 40;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--navbar-height);
  background: transparent;
  transition: all var(--transition-base);
  z-index: 50;
}

.navbar.scrolled {
  background: var(--color-surface-overlay);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: var(--shadow-sm);
  border-bottom: 1px solid var(--color-border);
}

.logo-icon {
  color: var(--color-primary-600);
}

.nav-link {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
  transition: color var(--transition-fast);
}

.nav-link:hover {
  color: var(--color-primary-600);
}

.ds-tab {
  background: var(--color-primary-50);
  color: var(--color-primary-800);
  font-weight: var(--font-weight-semibold);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-full);
}

.ds-tab:hover {
  background: var(--color-primary-100);
  color: var(--color-primary-900);
}

.mobile-toggle {
  width: 24px;
  height: 24px;
  position: relative;
  background: transparent;
  border: none;
  cursor: pointer;
  z-index: 60;
}

.line {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--color-text-primary);
  border-radius: 2px;
  transition: all var(--transition-base);
}

.line:nth-child(1) { top: 4px; }
.line:nth-child(2) { top: 11px; }
.line:nth-child(3) { top: 18px; }

.line-1-open { transform: translateY(7px) rotate(45deg); }
.line-2-open { opacity: 0; }
.line-3-open { transform: translateY(-7px) rotate(-45deg); }

.mobile-menu {
  position: fixed;
  top: var(--navbar-height);
  right: -100%;
  width: 100%;
  height: calc(100vh - var(--navbar-height));
  background: var(--color-surface);
  transition: right var(--transition-spring);
  border-top: 1px solid var(--color-border);
  overflow-y: auto;
}

.mobile-menu.is-open {
  right: 0;
}

.mobile-link {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.mobile-link:hover {
  background: var(--color-primary-50);
  color: var(--color-primary-600);
}

.mobile-menu .ds-tab {
  background: transparent;
  padding-left: var(--space-4);
  border-radius: var(--radius-lg);
}
</style>
