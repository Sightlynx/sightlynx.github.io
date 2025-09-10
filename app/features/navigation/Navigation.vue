<template>
  <nav
    class="fixed top-0 w-full bg-slate-900/95 backdrop-blur-md z-50 border-b border-slate-800"
  >
    <Container>
      <div class="flex justify-between items-center py-3 sm:py-4">
        <div class="flex items-center space-x-2 sm:space-x-3">
          <img
            src="/Logo.png"
            alt="Sightlynx Logo"
            class="w-8 h-8 sm:w-10 sm:h-10"
          />
          <span class="text-xl sm:text-2xl font-bold text-white"
            >Sightlynx</span
          >
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex space-x-6 xl:space-x-8">
          <a
            v-for="item in navigationItems"
            :key="item.id"
            :href="item.href"
            class="text-slate-300 hover:text-green-400 transition-colors font-medium text-sm xl:text-base"
          >
            {{ item.label }}
          </a>
        </div>

        <!-- Desktop CTA -->
        <div class="hidden md:flex items-center space-x-4">
          <Button
            variant="primary"
            @click="handleStartProject"
            class="transform transition-all duration-200 hover:scale-105 active:scale-95 text-sm xl:text-base"
          >
            <Icon
              name="heroicons:chat-bubble-left-right"
              class="w-4 h-4 xl:w-5 xl:h-5 mr-2"
            />
            <span class="hidden sm:inline">Discuss Project</span>
            <span class="sm:hidden">Discuss</span>
          </Button>
        </div>

        <!-- Mobile Menu Button -->
        <button
          @click="toggleMobileMenu"
          class="md:hidden flex flex-col items-center justify-center w-10 h-10 space-y-1.5 focus:outline-none focus:ring-2 focus:ring-green-500/50 rounded-lg transition-all duration-200 hover:bg-slate-800/50"
          :class="{ 'space-y-0': isMobileMenuOpen }"
          :aria-expanded="isMobileMenuOpen"
          aria-label="Toggle mobile menu"
        >
          <span
            class="w-6 h-0.5 bg-slate-300 transition-all duration-300 ease-in-out"
            :class="{ 'rotate-45 translate-y-2': isMobileMenuOpen }"
          ></span>
          <span
            class="w-6 h-0.5 bg-slate-300 transition-all duration-300 ease-in-out"
            :class="{ 'opacity-0 scale-0': isMobileMenuOpen }"
          ></span>
          <span
            class="w-6 h-0.5 bg-slate-300 transition-all duration-300 ease-in-out"
            :class="{ '-rotate-45 -translate-y-2': isMobileMenuOpen }"
          ></span>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div
        class="md:hidden overflow-hidden transition-all duration-300 ease-in-out"
        :class="
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        "
      >
        <div
          class="py-4 space-y-1 border-t border-slate-800 max-h-[calc(100vh-80px)] overflow-y-auto mobile-menu-scroll"
        >
          <a
            v-for="(item, index) in navigationItems"
            :key="item.id"
            :href="item.href"
            @click="closeMobileMenu"
            class="block text-slate-300 hover:text-green-400 transition-all duration-200 font-medium py-2.5 px-4 rounded-lg hover:bg-slate-800/50 transform hover:translate-x-2 text-sm"
            :style="{
              animationDelay: `${index * 30}ms`,
              animation: isMobileMenuOpen
                ? 'slideInLeft 0.3s ease-out forwards'
                : 'none',
            }"
          >
            {{ item.label }}
          </a>
          <div
            class="pt-3 px-4 pb-4"
            :style="{
              animationDelay: `${navigationItems.length * 30}ms`,
              animation: isMobileMenuOpen
                ? 'slideInLeft 0.3s ease-out forwards'
                : 'none',
            }"
          >
            <Button
              variant="primary"
              class="w-full flex items-center justify-center text-sm py-2.5"
              @click="handleStartProject"
            >
              <Icon
                name="heroicons:chat-bubble-left-right"
                class="w-4 h-4 mr-2"
              />
              Discuss Project
            </Button>
          </div>
        </div>
      </div>
    </Container>
  </nav>
</template>

<script setup lang="ts">
import Button from '~/shared/ui/Button/Button.vue';
import Container from '~/shared/ui/Container/Container.vue';

const isMobileMenuOpen = ref(false);

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
};

// Закрытие меню при клике вне его
const handleClickOutside = (event: Event) => {
  const target = event.target as HTMLElement;
  if (isMobileMenuOpen.value && !target.closest('nav')) {
    closeMobileMenu();
  }
};

// Закрытие меню при изменении размера экрана
const handleResize = () => {
  if (window.innerWidth >= 768) {
    closeMobileMenu();
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
  window.removeEventListener('resize', handleResize);
});

const handleStartProject = () => {
  // Закрываем мобильное меню если открыто
  closeMobileMenu();

  // Прокручиваем к секции контактов
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }
};

const navigationItems = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'technologies', label: 'Technologies', href: '#technologies' },
  { id: 'pricing', label: 'Pricing', href: '#pricing' },
  { id: 'presentation', label: 'Presentation', href: '#presentation' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
</script>
