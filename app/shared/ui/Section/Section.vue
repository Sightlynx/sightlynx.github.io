<template>
  <section :id="id" :class="sectionClasses">
    <slot />
  </section>
</template>

<script setup lang="ts">
interface Props {
  id?: string;
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  background?: 'default' | 'dark' | 'darker';
}

const props = withDefaults(defineProps<Props>(), {
  id: '',
  padding: 'lg',
  background: 'default',
});

const sectionClasses = computed(() => {
  const baseClasses = 'w-full';

  const paddings = {
    sm: 'py-8',
    md: 'py-16',
    lg: 'py-20',
    xl: 'py-24',
  } as const;

  const backgrounds = {
    default: 'bg-slate-900',
    dark: 'bg-slate-800',
    darker: 'bg-darker-teal',
  } as const;

  return `${baseClasses} ${paddings[props.padding]} ${backgrounds[props.background]}`;
});
</script>
