<template>
  <div :class="['section-title', `align-${align}`]">
    <AppBadge v-if="badge" variant="accent" class="mb-4">
      {{ badge }}
    </AppBadge>
    <h2 class="title">
      {{ title }}
    </h2>
    <div class="divider"></div>
    <p v-if="subtitle" class="subtitle">
      {{ subtitle }}
    </p>
  </div>
</template>

<script setup>
import AppBadge from './AppBadge.vue';

defineProps({
  badge: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  },
  align: {
    type: String,
    default: 'center',
    validator: (value) => ['left', 'center', 'right'].includes(value)
  }
});
</script>

<style scoped>
.section-title {
  margin-bottom: var(--space-12);
  display: flex;
  flex-direction: column;
}

.align-center {
  align-items: center;
  text-align: center;
}

.align-left {
  align-items: flex-start;
  text-align: left;
}

.align-right {
  align-items: flex-end;
  text-align: right;
}

.title {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-4);
  line-height: var(--line-height-tight);
}

@media (min-width: 768px) {
  .title {
    font-size: var(--font-size-4xl);
  }
}

.divider {
  width: 64px;
  height: 4px;
  background: var(--gradient-primary);
  border-radius: var(--radius-full);
  margin-bottom: var(--space-6);
}

.subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  max-width: 600px;
  line-height: var(--line-height-relaxed);
}
</style>
