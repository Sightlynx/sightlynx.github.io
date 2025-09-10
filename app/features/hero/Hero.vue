<template>
  <Section
    id="home"
    background="darker"
    padding="xl"
    class="pt-24 relative overflow-hidden"
    ref="heroSection"
    @mousemove="handleMouseMove"
  >
    <!-- 3D Background Elements -->
    <div class="absolute inset-0 pointer-events-none">
      <!-- Floating geometric shapes -->
      <div
        class="absolute top-20 left-10 w-32 h-32 bg-green-400/10 rounded-full blur-xl animate-pulse transform-gpu floating-element"
        :style="getElementStyle(0.1, 0.2)"
      ></div>
      <div
        class="absolute top-40 right-20 w-24 h-24 bg-slate-400/10 rounded-full blur-lg animate-pulse delay-1000 transform-gpu floating-element"
        :style="getElementStyle(0.15, 0.3)"
      ></div>
      <div
        class="absolute bottom-32 left-1/4 w-16 h-16 bg-green-500/20 rounded-full blur-md animate-pulse delay-500 transform-gpu floating-element"
        :style="getElementStyle(0.2, 0.25)"
      ></div>

      <!-- 3D Grid pattern -->
      <div class="absolute inset-0 opacity-5">
        <div class="grid grid-cols-12 grid-rows-8 h-full w-full">
          <div
            v-for="i in 96"
            :key="i"
            class="border border-green-400/20 transform-gpu hover:scale-110 transition-all duration-1000"
            :style="getGridCellStyle(i)"
          ></div>
        </div>
      </div>

      <!-- Floating cubes -->
      <div
        class="absolute top-1/4 right-1/4 w-8 h-8 bg-green-400/30 transform-gpu rotate-45 animate-spin-slow floating-element"
        :style="getElementStyle(0.3, 0.4)"
      ></div>
      <div
        class="absolute bottom-1/3 left-1/3 w-6 h-6 bg-slate-400/30 transform-gpu rotate-12 animate-pulse delay-700 floating-element"
        :style="getElementStyle(0.25, 0.35)"
      ></div>
      <div
        class="absolute top-1/2 right-1/3 w-4 h-4 bg-green-500/40 transform-gpu rotate-45 animate-bounce delay-300 floating-element"
        :style="getElementStyle(0.35, 0.45)"
      ></div>

      <!-- 3D Lines -->
      <div
        class="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-green-400/20 to-transparent transform-gpu"
        :style="getLineStyle(0.1)"
      ></div>
      <div
        class="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-slate-400/20 to-transparent transform-gpu"
        :style="getLineStyle(0.15)"
      ></div>
    </div>
    <Container>
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <div class="space-y-8">
          <div
            class="inline-flex items-center px-4 py-2 bg-green-500/20 rounded-full text-sm font-medium text-green-400"
          >
            <Icon name="heroicons:sparkles" class="w-4 h-4 mr-2" />
            Professional IT Solutions
          </div>

          <h1 class="text-6xl lg:text-7xl font-bold leading-tight">
            We Design and Develop
            <span class="text-green-400">Custom Solutions</span>
          </h1>

          <p class="text-xl text-slate-300 leading-relaxed max-w-lg">
            Tailored to the Specific Needs of Each Business
          </p>

          <div class="flex flex-col sm:flex-row gap-4">
            <Button
              variant="primary"
              size="lg"
              @click="handleStartProject"
              class="transform transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <Icon
                name="heroicons:chat-bubble-left-right"
                class="w-5 h-5 inline mr-2"
              />
              Discuss Project
            </Button>
            <Button variant="secondary" size="lg" @click="scrollToPresentation">
              <Icon
                name="heroicons:document-text"
                class="w-5 h-5 inline mr-2"
              />
              View Presentation
            </Button>
          </div>

          <!-- Trust indicators -->
          <div
            class="flex flex-wrap items-center gap-8 pt-8 border-t border-slate-700"
          >
            <div class="flex items-center gap-2 text-slate-400">
              <Icon
                name="heroicons:check-circle"
                class="w-5 h-5 text-green-400"
              />
              <span class="text-sm">Free Consultation</span>
            </div>
            <div class="flex items-center gap-2 text-slate-400">
              <Icon name="heroicons:clock" class="w-5 h-5 text-green-400" />
              <span class="text-sm">24/7 Support</span>
            </div>
            <div class="flex items-center gap-2 text-slate-400">
              <Icon
                name="heroicons:shield-check"
                class="w-5 h-5 text-green-400"
              />
              <span class="text-sm">Quality Guarantee</span>
            </div>
          </div>
        </div>

        <div class="relative">
          <!-- 3D floating card with perspective -->
          <div
            class="transform-gpu perspective-1000 hover:scale-105 transition-all duration-500 hover:rotate-y-2"
          >
            <div
              class="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700 shadow-2xl transform-gpu hover:translate-z-8 transition-all duration-500"
            >
              <div class="space-y-6">
                <div class="flex items-center justify-between">
                  <h3 class="text-lg font-semibold text-white">Our Projects</h3>
                  <div
                    class="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"
                  ></div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                  <div
                    class="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 text-center transform-gpu hover:scale-110 hover:rotate-1 transition-all duration-300 shadow-lg"
                  >
                    <div class="text-2xl font-bold text-slate-900">50+</div>
                    <div class="text-sm text-slate-700">Projects</div>
                  </div>
                  <div
                    class="bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg p-4 text-center transform-gpu hover:scale-110 hover:-rotate-1 transition-all duration-300 shadow-lg"
                  >
                    <div class="text-2xl font-bold text-white">100%</div>
                    <div class="text-sm text-slate-300">Quality</div>
                  </div>
                </div>

                <div
                  class="h-32 bg-gradient-to-r from-green-500 to-slate-600 rounded-lg flex items-center justify-center transform-gpu hover:scale-105 hover:rotate-y-3 transition-all duration-500 shadow-xl"
                >
                  <Icon
                    name="heroicons:code-bracket"
                    class="w-16 h-16 text-white/80 transform-gpu hover:scale-110 transition-all duration-300"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Floating geometric shapes for futuristic effect -->
          <div
            class="absolute -top-4 -right-4 w-8 h-8 bg-green-400/20 rounded-full animate-pulse transform-gpu hover:scale-150 transition-all duration-1000"
          ></div>
          <div
            class="absolute -bottom-2 -left-2 w-6 h-6 bg-slate-400/30 rounded-full animate-pulse delay-500 transform-gpu hover:scale-125 transition-all duration-1000"
          ></div>
          <div
            class="absolute top-1/2 -right-8 w-4 h-4 bg-green-500/40 rounded-full animate-pulse delay-1000 transform-gpu hover:scale-200 transition-all duration-1000"
          ></div>
        </div>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Button from '~/shared/ui/Button/Button.vue';
import Container from '~/shared/ui/Container/Container.vue';
import Section from '~/shared/ui/Section/Section.vue';

// Mouse tracking for 3D effects
const heroSection = ref<HTMLElement>();
const mousePosition = reactive({ x: 0, y: 0 });

const handleMouseMove = (event: MouseEvent) => {
  if (
    !heroSection.value ||
    typeof heroSection.value.getBoundingClientRect !== 'function'
  )
    return;

  const rect = heroSection.value.getBoundingClientRect();
  mousePosition.x = (event.clientX - rect.left) / rect.width;
  mousePosition.y = (event.clientY - rect.top) / rect.height;
};

const getElementStyle = (intensityX: number, intensityY: number) => {
  const moveX = (mousePosition.x - 0.5) * intensityX * 50;
  const moveY = (mousePosition.y - 0.5) * intensityY * 50;
  const rotateX = (mousePosition.y - 0.5) * intensityY * 10;
  const rotateY = (mousePosition.x - 0.5) * intensityX * 10;

  return {
    transform: `translate3d(${moveX}px, ${moveY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
    transition: 'transform 0.1s ease-out',
  };
};

const getGridCellStyle = (index: number) => {
  const row = Math.floor(index / 12);
  const col = index % 12;
  const centerX = col / 11;
  const centerY = row / 7;

  const distanceX = Math.abs(mousePosition.x - centerX);
  const distanceY = Math.abs(mousePosition.y - centerY);
  const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

  const intensity = Math.max(0, 1 - distance * 2);
  const moveX = (mousePosition.x - centerX) * intensity * 20;
  const moveY = (mousePosition.y - centerY) * intensity * 20;
  const scale = 1 + intensity * 0.1;

  return {
    transform: `translate3d(${moveX}px, ${moveY}px, 0) scale(${scale})`,
    transition: 'transform 0.2s ease-out',
  };
};

const getLineStyle = (intensity: number) => {
  const rotate = (mousePosition.x - 0.5) * intensity * 20;
  const skew = (mousePosition.y - 0.5) * intensity * 5;

  return {
    transform: `rotate(${rotate}deg) skewY(${skew}deg)`,
    transition: 'transform 0.3s ease-out',
  };
};

const handleStartProject = () => {
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    // Добавляем небольшую задержку для визуальной обратной связи
    setTimeout(() => {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }
};

const scrollToPresentation = () => {
  const presentationSection = document.getElementById('presentation');
  if (presentationSection) {
    presentationSection.scrollIntoView({ behavior: 'smooth' });
  }
};
</script>
