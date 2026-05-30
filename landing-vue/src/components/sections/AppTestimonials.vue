<template>
  <section id="testimonials" class="section">
    <AppContainer>
      <div ref="target">
        <SectionTitle
          badge="Opiniones"
          title="Lo que Dicen Nuestros Usuarios"
          subtitle="Unete a miles de personas que ya estan multiplicando su patrimonio con Zenith."
          :class="{ 'animate-fade-in-up': isVisible }"
        />

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 sm:px-0">
          <AppCard
            v-for="(test, index) in testimonials"
            :key="test.name"
            variant="glass"
            class="flex flex-col justify-between"
            :class="{ 'animate-fade-in-up': isVisible }"
            :style="{ 'animation-delay': `${index * 0.15}s` }"
          >
            <div class="flex flex-row gap-0.5 mb-4 text-accent-500">
              <svg v-for="i in test.rating" :key="i" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </div>
            <p class="italic text-base text-text-primary leading-relaxed mb-6 grow">"{{ test.quote }}"</p>
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-full flex items-center justify-center font-heading font-bold text-lg text-white" style="background: var(--gradient-primary)">
                {{ test.initial }}
              </div>
              <div>
                <div class="font-semibold text-text-primary">{{ test.name }}</div>
                <div class="text-sm text-text-secondary">{{ test.role }}</div>
              </div>
            </div>
          </AppCard>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<script setup>
import { testimonials } from '../../data/content';
import { useIntersectionObserver } from '../../composables/useIntersectionObserver';
import AppContainer from '../ui/AppContainer.vue';
import AppCard from '../ui/AppCard.vue';
import SectionTitle from '../ui/SectionTitle.vue';

const { target, isVisible } = useIntersectionObserver({ threshold: 0.1 });
</script>
