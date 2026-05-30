<template>
  <div :class="['container', `container-${size}`]">
    <slot />
  </div>
</template>

<script setup>
defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (val) => ['sm', 'md', 'lg', 'xl'].includes(val)
  }
});
</script>

<style scoped>
.container-sm { max-width: 800px; }
.container-md { max-width: 1200px; }
.container-lg { max-width: 1440px; }
.container-xl { max-width: 100%; }
</style>
