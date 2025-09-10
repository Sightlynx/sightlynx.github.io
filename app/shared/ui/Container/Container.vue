<template>
  <div :class="containerClasses">
    <slot />
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  size: {
    type: String,
    default: 'lg',
    validator: value => ['sm', 'md', 'lg', 'xl'].includes(value),
  },
});

const containerClasses = computed(() => {
  const baseClasses = 'mx-auto px-4 sm:px-6 lg:px-8';

  const sizes = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-7xl',
    xl: 'max-w-8xl',
  };

  return `${baseClasses} ${sizes[props.size]}`;
});
</script>
