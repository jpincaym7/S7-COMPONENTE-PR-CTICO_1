<template>
  <section class="hero relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-16">
    <div class="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div class="blob blob-1 absolute rounded-full blur-[80px] opacity-10 animate-pulse bg-primary-800 top-[10%] left-[20%] w-[400px] h-[400px]"></div>
      <div class="blob blob-2 absolute rounded-full blur-[80px] opacity-10 animate-pulse bg-secondary-500 bottom-[10%] right-[10%] w-[500px] h-[500px]" style="animation-delay: -4s"></div>
      <div class="blob blob-3 absolute rounded-full blur-[80px] opacity-10 animate-pulse bg-accent-400 top-[40%] left-[50%] w-[300px] h-[300px]" style="animation-delay: -2s"></div>
      
      <div class="shape shape-1 absolute top-[20%] right-[15%] opacity-40 animate-pulse text-primary-400">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/></svg>
      </div>
      <div class="shape shape-2 absolute top-[60%] left-[10%] opacity-40 animate-pulse text-secondary-400" style="animation-delay: 1s">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>
      </div>
      <div class="shape shape-3 absolute bottom-[20%] right-[30%] opacity-40 animate-pulse text-accent-400" style="animation-delay: 2s">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/></svg>
      </div>
    </div>

    <AppContainer class="relative z-10">
      <div class="max-w-[800px] mx-auto text-center flex flex-col items-center">
        <AppBadge variant="accent" class="mb-6 animate-fade-in-up">
          {{ heroContent.badge }}
        </AppBadge>
        
        <h1 class="hero-title animate-fade-in-up delay-1 text-4xl sm:text-5xl md:text-6xl px-4">
          <span class="text-gradient">Toma el Control Total</span><br class="hidden sm:block" />
          de tus Finanzas Personales
        </h1>
        
        <p class="hero-subtitle animate-fade-in-up delay-2 px-4 text-base sm:text-lg md:text-xl">
          {{ heroContent.subtitle }}
        </p>
        
        <div class="flex flex-wrap justify-center gap-4 mb-16 animate-fade-in-up delay-3">
          <AppButton variant="primary" size="lg" href="#pricing">
            {{ heroContent.ctaPrimary }}
          </AppButton>
          <AppButton variant="outline" size="lg" href="#features">
            {{ heroContent.ctaSecondary }}
          </AppButton>
        </div>
        
        <div class="stats-card animate-fade-in delay-4 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 p-6 md:p-8 mt-8 md:mt-0 w-[90%] md:w-full max-w-3xl">
          <div class="flex flex-col items-center">
            <span class="stat-value">150k+</span>
            <span class="stat-label">Usuarios</span>
          </div>
          <div class="w-full md:w-px h-px md:h-8 bg-neutral-200"></div>
          <div class="flex flex-col items-center">
            <span class="stat-value">$2.4B</span>
            <span class="stat-label">Gestionados</span>
          </div>
          <div class="w-full md:w-px h-px md:h-8 bg-neutral-200"></div>
          <div class="flex flex-col items-center">
            <span class="stat-value">99.9%</span>
            <span class="stat-label">Uptime</span>
          </div>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<script setup>
import { heroContent } from '../../data/content';
import AppContainer from '../ui/AppContainer.vue';
import AppButton from '../ui/AppButton.vue';
import AppBadge from '../ui/AppBadge.vue';
</script>

<style scoped>
.hero-title {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-tight);
  margin-bottom: var(--space-6);
  color: var(--color-text-primary);
}

.hero-subtitle {
  font-size: var(--font-size-xl);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-10);
  max-width: 600px;
  line-height: var(--line-height-relaxed);
}

.stats-card {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-lg);
  width: 100%;
}

.stat-value {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

.stat-label {
  font-size: var(--font-size-sm);
  color: var(--color-primary-600);
}
</style>
