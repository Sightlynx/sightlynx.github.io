<template>
  <section :id="id" :class="sectionClasses">
    <slot />
  </section>
</template>

<script setup lang="ts">
const props = defineProps({
  id: {
    type: String,
    default: '',
  },
  padding: {
    type: String,
    default: 'lg',
    validator: value => ['sm', 'md', 'lg', 'xl'].includes(value),
  },
  background: {
    type: String,
    default: 'default',
    validator: value => ['default', 'dark', 'darker'].includes(value),
  },
});

const sectionClasses = computed(() => {
  const baseClasses = 'w-full';

  const paddings = {
    sm: 'py-8',
    md: 'py-16',
    lg: 'py-20',
    xl: 'py-24',
  };

  const backgrounds = {
    default: 'bg-slate-900',
    dark: 'bg-slate-800',
    darker: 'bg-darker-teal',
  };

  return `${baseClasses} ${paddings[props.padding]} ${backgrounds[props.background]}`;
});
</script>
