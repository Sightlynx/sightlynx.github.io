<template>
  <button :class="buttonClasses" :type="type" @click="$emit('click', $event)">
    <slot />
  </button>
</template>

<script setup lang="ts">
const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: value => ['primary', 'secondary'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: value => ['sm', 'md', 'lg'].includes(value),
  },
  type: {
    type: String,
    default: 'button',
  },
});

const emit = defineEmits(['click']);

const buttonClasses = computed(() => {
  const baseClasses =
    'font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl';

  const variants = {
    primary:
      'bg-green-500 hover:bg-green-600 text-slate-900 hover:brightness-110',
    secondary:
      'bg-transparent hover:bg-white/10 text-white border-2 border-green-500 hover:border-green-400',
  };

  const sizes = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-8',
    lg: 'py-4 px-12 text-lg',
  };

  return `${baseClasses} ${variants[props.variant]} ${sizes[props.size]}`;
});
</script>
