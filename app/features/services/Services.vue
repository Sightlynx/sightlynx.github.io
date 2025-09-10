<template>
  <Section
    id="services"
    background="default"
    padding="xl"
    class="relative overflow-hidden"
    ref="servicesSection"
    @mousemove="handleMouseMove"
  >
    <!-- 3D Background Elements -->
    <div class="absolute inset-0 pointer-events-none">
      <!-- Floating geometric shapes -->
      <div
        class="absolute top-10 right-10 w-20 h-20 bg-green-400/5 rounded-full blur-2xl animate-float transform-gpu"
        :style="getElementStyle(0.08, 0.15)"
      ></div>
      <div
        class="absolute bottom-20 left-10 w-16 h-16 bg-slate-400/5 rounded-full blur-xl animate-float-delayed transform-gpu"
        :style="getElementStyle(0.12, 0.18)"
      ></div>
      <div
        class="absolute top-1/2 left-1/4 w-12 h-12 bg-green-500/10 rounded-full blur-lg animate-float-slow transform-gpu"
        :style="getElementStyle(0.1, 0.2)"
      ></div>

      <!-- 3D Lines -->
      <div
        class="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-green-400/10 to-transparent transform-gpu"
        :style="getLineStyle(0.05)"
      ></div>
      <div
        class="absolute bottom-1/4 right-0 w-full h-px bg-gradient-to-l from-transparent via-slate-400/10 to-transparent transform-gpu"
        :style="getLineStyle(0.08)"
      ></div>
    </div>
    <Container>
      <div class="text-center mb-20">
        <h2 class="text-5xl font-bold text-white mb-6">Our Services</h2>
        <p class="text-xl text-slate-300 max-w-3xl mx-auto">
          Full range of design and development for your business
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(service, index) in services"
          :key="service.id"
          class="futuristic-card bg-slate-800 p-8 rounded-2xl border border-slate-700 group"
        >
          <div
            class="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mb-6 transform-gpu group-hover:scale-110 transition-all duration-300"
            :class="getIconRotationClass(index)"
          >
            <Icon
              :name="service.icon"
              class="w-8 h-8 text-slate-900 group-hover:scale-110 transition-transform duration-300"
            />
          </div>

          <h3
            class="text-2xl font-bold text-white mb-4 group-hover:text-green-400 transition-colors duration-300"
          >
            {{ service.title }}
          </h3>
          <p
            class="text-slate-300 leading-relaxed mb-4 group-hover:text-slate-200 transition-colors duration-300"
          >
            {{ service.description }}
          </p>

          <ul
            class="text-slate-400 space-y-2 group-hover:text-slate-300 transition-colors duration-300"
          >
            <li
              v-for="feature in service.features"
              :key="feature"
              class="transform-gpu group-hover:translate-x-2 transition-transform duration-300"
            >
              • {{ feature }}
            </li>
          </ul>
        </div>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from '~/shared/ui/Container/Container.vue';
import Section from '~/shared/ui/Section/Section.vue';
import { services } from '~/entities/service/data';

// Mouse tracking for 3D effects
const servicesSection = ref<HTMLElement>();
const mousePosition = reactive({ x: 0, y: 0 });

const handleMouseMove = (event: MouseEvent) => {
  if (
    !servicesSection.value ||
    typeof servicesSection.value.getBoundingClientRect !== 'function'
  )
    return;

  const rect = servicesSection.value.getBoundingClientRect();
  mousePosition.x = (event.clientX - rect.left) / rect.width;
  mousePosition.y = (event.clientY - rect.top) / rect.height;
};

const getElementStyle = (intensityX: number, intensityY: number) => {
  const moveX = (mousePosition.x - 0.5) * intensityX * 30;
  const moveY = (mousePosition.y - 0.5) * intensityY * 30;
  const rotateX = (mousePosition.y - 0.5) * intensityY * 5;
  const rotateY = (mousePosition.x - 0.5) * intensityX * 5;

  return {
    transform: `translate3d(${moveX}px, ${moveY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
    transition: 'transform 0.15s ease-out',
  };
};

const getLineStyle = (intensity: number) => {
  const rotate = (mousePosition.x - 0.5) * intensity * 10;
  const skew = (mousePosition.y - 0.5) * intensity * 3;

  return {
    transform: `rotate(${rotate}deg) skewY(${skew}deg)`,
    transition: 'transform 0.2s ease-out',
  };
};

const getIconRotationClass = (index: number) => {
  const rotations = [
    'group-hover:rotate-12',
    'group-hover:-rotate-6',
    'group-hover:rotate-6',
    'group-hover:-rotate-12',
    'group-hover:rotate-3',
    'group-hover:-rotate-9',
  ];

  return rotations[index % rotations.length];
};
</script>
