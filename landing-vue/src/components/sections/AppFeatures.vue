<template>
  <section id="features" class="section">
    <AppContainer>
      <div ref="target">
        <SectionTitle
          badge="Soluciones"
          title="Herramientas Financieras Inteligentes"
          subtitle="Todo lo que necesitas para hacer la transicion hacia una salud financiera solida, en una sola plataforma intuitiva."
          :class="{ 'animate-fade-in-up': isVisible }"
        />

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 sm:px-0">
          <AppCard
            v-for="(feature, index) in features"
            :key="feature.title"
            variant="glass"
            hoverable
            class="flex flex-col h-full"
            :class="{ 'animate-fade-in-up': isVisible }"
            :style="{ 'animation-delay': `${index * 0.1}s` }"
          >
            <div class="feature-icon" v-html="feature.icon"></div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-desc">{{ feature.description }}</p>
          </AppCard>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<script setup>
import { features } from '../../data/content';
import { useIntersectionObserver } from '../../composables/useIntersectionObserver';
import AppContainer from '../ui/AppContainer.vue';
import AppCard from '../ui/AppCard.vue';
import SectionTitle from '../ui/SectionTitle.vue';

const { target, isVisible } = useIntersectionObserver({ threshold: 0.1 });
</script>

<style scoped>
.feature-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-inverse);
  background: var(--gradient-primary);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-4);
  box-shadow: var(--shadow-sm);
}

.feature-title {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--space-2);
  color: var(--color-text-primary);
}

.feature-desc {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  flex-grow: 1;
}
</style>
