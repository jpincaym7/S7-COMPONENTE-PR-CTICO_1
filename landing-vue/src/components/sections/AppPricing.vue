<template>
  <section id="pricing" class="section">
    <AppContainer>
      <div ref="target">
        <SectionTitle
          badge="Planes"
          title="Elige tu Plan"
          subtitle="Opciones flexibles para individuos y familias comprometidas con su crecimiento financiero."
          :class="{ 'animate-fade-in-up': isVisible }"
        />

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8 max-w-[1100px] mx-auto items-stretch px-4 sm:px-0 mt-12 md:mt-0">
          <AppCard
            v-for="(plan, index) in pricingPlans"
            :key="plan.name"
            :variant="plan.highlighted ? 'elevated' : 'glass'"
            class="relative flex flex-col p-8 h-full"
            :class="[
              plan.highlighted ? 'border-primary-400 scale-105 z-10' : '',
              { 'animate-fade-in-up': isVisible }
            ]"
            :style="{ 'animation-delay': `${index * 0.15}s` }"
          >
            <div v-if="plan.badge" class="absolute -top-4 left-1/2 -translate-x-1/2">
              <AppBadge variant="accent" class="shadow-md">{{ plan.badge }}</AppBadge>
            </div>
            
            <h3 class="plan-name">{{ plan.name }}</h3>
            <div class="text-center mb-4">
              <span class="price">{{ plan.price }}</span>
              <span v-if="plan.period" class="period">{{ plan.period }}</span>
            </div>
            <p class="plan-desc">{{ plan.description }}</p>
            
            <ul class="flex flex-col gap-3 mb-8 grow">
              <li v-for="feat in plan.features" :key="feat" class="flex items-start gap-3 text-sm text-text-primary">
                <svg class="w-5 h-5 text-primary-500 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                <span>{{ feat }}</span>
              </li>
            </ul>
            
            <AppButton
              :variant="plan.highlighted ? 'primary' : 'outline'"
              size="lg"
              class="w-full mt-auto"
            >
              {{ plan.cta }}
            </AppButton>
          </AppCard>
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<script setup>
import { pricingPlans } from '../../data/content';
import { useIntersectionObserver } from '../../composables/useIntersectionObserver';
import AppContainer from '../ui/AppContainer.vue';
import AppCard from '../ui/AppCard.vue';
import AppBadge from '../ui/AppBadge.vue';
import AppButton from '../ui/AppButton.vue';
import SectionTitle from '../ui/SectionTitle.vue';

const { target, isVisible } = useIntersectionObserver({ threshold: 0.1 });
</script>

<style scoped>
.plan-name {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-4);
  text-align: center;
}

.price {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
}

.period {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.plan-desc {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  text-align: center;
  margin-bottom: var(--space-6);
  min-height: 40px;
}
</style>
