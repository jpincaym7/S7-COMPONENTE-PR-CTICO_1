import { ref, onMounted, onUnmounted } from 'vue';

export function useIntersectionObserver(options = {}) {
  const target = ref(null);
  const isVisible = ref(false);
  const hasAnimated = ref(false);
  let observer = null;

  onMounted(() => {
    const element = target.value;
    if (!element) return;

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.value) {
          isVisible.value = true;
          hasAnimated.value = true;
          observer.unobserve(element);
        }
      },
      { threshold: options.threshold || 0.15, rootMargin: options.rootMargin || '0px' }
    );

    observer.observe(element);
  });

  onUnmounted(() => {
    if (observer) {
      observer.disconnect();
    }
  });

  return { target, isVisible, hasAnimated };
}
