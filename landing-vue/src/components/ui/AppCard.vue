<template>
  <article 
    :class="[
      'card', 
      `card-${variant}`,
      { 'is-hoverable': hoverable }
    ]"
  >
    <slot />
  </article>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'glass', 'elevated'].includes(value)
  },
  hoverable: {
    type: Boolean,
    default: false
  }
});
</script>

<style scoped>
.card {
  padding: var(--space-6);
  border-radius: var(--radius-2xl);
  transition: all var(--transition-base);
}

.card-default {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
}

.card-glass {
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--color-border);
}

.card-elevated {
  background: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
}

.is-hoverable:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
  border-color: var(--color-primary-300);
}
</style>
