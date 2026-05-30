<template>
  <div class="input-wrapper" :class="{ 'has-error': error }">
    <div class="input-container">
      <component
        :is="textarea ? 'textarea' : 'input'"
        :type="type"
        :id="name"
        :name="name"
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        @blur="$emit('blur', $event)"
        class="input"
        :class="{ 'textarea': textarea }"
        placeholder=" "
        v-bind="$attrs"
      />
      <label :for="name" class="label">
        {{ label }} <span v-if="$attrs.required" class="required">*</span>
      </label>
    </div>
    <Transition name="fade">
      <span v-if="error" class="error-msg">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="error-icon"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        {{ error }}
      </span>
    </Transition>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  label: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'text'
  },
  error: {
    type: String,
    default: ''
  },
  textarea: {
    type: Boolean,
    default: false
  }
});

defineEmits(['update:modelValue', 'blur']);
</script>

<style scoped>
.input-wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.input-container {
  position: relative;
  width: 100%;
}

.input {
  width: 100%;
  padding: var(--space-6) var(--space-4) var(--space-2) var(--space-4);
  font-size: var(--font-size-base);
  font-family: var(--font-family-body);
  color: var(--color-text-primary);
  background: var(--color-surface);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-lg);
  outline: none;
  transition: all var(--transition-base);
}

.input:focus {
  border-color: var(--color-primary-400);
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15);
}

.textarea {
  min-height: 120px;
  resize: vertical;
}

.label {
  position: absolute;
  left: var(--space-4);
  top: 14px;
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  transition: all var(--transition-fast);
  pointer-events: none;
  transform-origin: left top;
}

.input:focus ~ .label,
.input:not(:placeholder-shown) ~ .label {
  transform: translateY(-8px) scale(0.75);
  color: var(--color-primary-600);
}

.required {
  color: var(--color-error);
}

.has-error .input {
  border-color: var(--color-error);
  background: var(--color-error-bg);
}
.has-error .label {
  color: var(--color-error);
}
.has-error .input:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
}

.error-msg {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  margin-top: var(--space-1);
  font-size: var(--font-size-sm);
  color: var(--color-error);
}

.error-icon {
  flex-shrink: 0;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition-fast), transform var(--transition-fast);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
