<template>
  <Section
    id="technologies"
    background="darker"
    padding="xl"
    class="relative overflow-hidden"
    ref="technologiesSection"
    @mousemove="handleMouseMove"
  >
    <!-- 3D Background Elements -->
    <div class="absolute inset-0 pointer-events-none">
      <!-- Floating tech elements -->
      <div
        class="absolute top-20 left-1/3 w-24 h-24 bg-green-400/8 rounded-full blur-2xl animate-float transform-gpu"
        :style="getElementStyle(0.1, 0.18)"
      ></div>
      <div
        class="absolute bottom-32 right-1/4 w-18 h-18 bg-slate-400/8 rounded-full blur-xl animate-float-delayed transform-gpu"
        :style="getElementStyle(0.12, 0.22)"
      ></div>
      <div
        class="absolute top-1/3 right-10 w-12 h-12 bg-green-500/8 rounded-full blur-lg animate-float-slow transform-gpu"
        :style="getElementStyle(0.08, 0.12)"
      ></div>

      <!-- Subtle grid pattern -->
      <div class="absolute inset-0 opacity-2">
        <div class="grid grid-cols-12 grid-rows-8 h-full w-full">
          <div
            v-for="i in 96"
            :key="i"
            class="border border-green-400/8 transform-gpu transition-all duration-300"
            :style="getSubtleGridStyle(i)"
          ></div>
        </div>
      </div>

      <!-- Minimal floating elements -->
      <div
        v-for="i in 4"
        :key="`element-${i}`"
        class="absolute w-1 h-1 bg-green-400/15 rounded-full transform-gpu"
        :style="getMinimalElementStyle(i)"
      ></div>

      <!-- Subtle floating cubes -->
      <div
        class="absolute top-1/4 left-1/5 w-4 h-4 bg-green-400/12 transform-gpu rotate-45 animate-spin-slow"
        :style="getElementStyle(0.1, 0.15)"
      ></div>
      <div
        class="absolute bottom-1/4 right-1/5 w-3 h-3 bg-slate-400/10 transform-gpu rotate-12 animate-pulse delay-500"
        :style="getElementStyle(0.08, 0.12)"
      ></div>
    </div>
    <Container>
      <div class="text-center mb-20">
        <h2 class="text-5xl font-bold text-white mb-6">Technologies</h2>
        <p class="text-xl text-slate-300">
          Modern technology stack for your projects
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-16">
        <div class="space-y-8">
          <div
            class="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 group hover:border-green-400/30 transition-all duration-300"
          >
            <h3
              class="text-3xl font-bold text-green-400 mb-6 group-hover:text-green-300 transition-colors duration-300"
            >
              Technologies
            </h3>

            <div class="space-y-6">
              <div
                v-for="category in devCategories"
                :key="category.id"
                class="group"
              >
                <h4
                  class="text-xl font-semibold text-white mb-3 group-hover:text-green-400 transition-colors duration-300"
                >
                  {{ category.title }}
                </h4>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="tech in category.technologies"
                    :key="tech.id"
                    class="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm hover:bg-green-500/30 hover:scale-105 transition-all duration-200"
                  >
                    {{ tech.name }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-8">
          <div
            class="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 group hover:border-green-400/30 transition-all duration-300"
          >
            <h3
              class="text-3xl font-bold text-green-400 mb-6 group-hover:text-green-300 transition-colors duration-300"
            >
              Design Tools
            </h3>

            <div class="space-y-4">
              <div
                v-for="tech in designTechnologies"
                :key="tech.id"
                class="flex items-center space-x-3 hover:translate-x-2 transition-all duration-200 group"
              >
                <Icon
                  name="heroicons:eye"
                  class="w-6 h-6 text-green-400 group-hover:scale-110 transition-transform duration-200"
                />
                <span
                  class="text-white text-lg group-hover:text-green-400 transition-colors duration-200"
                  >{{ tech.name }}</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Container from '~/shared/ui/Container/Container.vue';
import Section from '~/shared/ui/Section/Section.vue';
import { technologyCategories } from '~/entities/technology/data';

const devCategories = technologyCategories.filter(cat => cat.id !== 'design');
const designTechnologies =
  technologyCategories.find(cat => cat.id === 'design')?.technologies || [];

// Mouse tracking for 3D effects
const technologiesSection = ref<HTMLElement>();
const mousePosition = reactive({ x: 0, y: 0 });

const handleMouseMove = (event: MouseEvent) => {
  if (
    !technologiesSection.value ||
    typeof technologiesSection.value.getBoundingClientRect !== 'function'
  )
    return;

  const rect = technologiesSection.value.getBoundingClientRect();
  mousePosition.x = (event.clientX - rect.left) / rect.width;
  mousePosition.y = (event.clientY - rect.top) / rect.height;
};

const getElementStyle = (intensityX: number, intensityY: number) => {
  const moveX = (mousePosition.x - 0.5) * intensityX * 40;
  const moveY = (mousePosition.y - 0.5) * intensityY * 40;
  const rotateX = (mousePosition.y - 0.5) * intensityY * 8;
  const rotateY = (mousePosition.x - 0.5) * intensityX * 8;

  return {
    transform: `translate3d(${moveX}px, ${moveY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
    transition: 'transform 0.12s ease-out',
  };
};

const getSubtleGridStyle = (index: number) => {
  const row = Math.floor(index / 12);
  const col = index % 12;
  const centerX = col / 11;
  const centerY = row / 7;

  const distanceX = Math.abs(mousePosition.x - centerX);
  const distanceY = Math.abs(mousePosition.y - centerY);
  const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

  const intensity = Math.max(0, 1 - distance * 2);
  const moveX = (mousePosition.x - centerX) * intensity * 8;
  const moveY = (mousePosition.y - centerY) * intensity * 8;
  const scale = 1 + intensity * 0.05;
  const opacity = 0.05 + intensity * 0.1;

  return {
    transform: `translate3d(${moveX}px, ${moveY}px, 0) scale(${scale})`,
    opacity: opacity,
    transition: 'all 0.3s ease-out',
  };
};

const getMinimalElementStyle = (index: number) => {
  const positions = [
    { x: 0.2, y: 0.3 },
    { x: 0.8, y: 0.4 },
    { x: 0.3, y: 0.7 },
    { x: 0.7, y: 0.6 },
  ];

  const pos = positions[index - 1] || { x: 0.5, y: 0.5 };
  const moveX = (mousePosition.x - pos.x) * 15;
  const moveY = (mousePosition.y - pos.y) * 15;
  const scale = 1 + Math.abs(mousePosition.x - pos.x) * 0.2;

  return {
    left: `${pos.x * 100}%`,
    top: `${pos.y * 100}%`,
    transform: `translate3d(${moveX}px, ${moveY}px, 0) scale(${scale})`,
    transition: 'transform 0.4s ease-out',
  };
};
</script>
