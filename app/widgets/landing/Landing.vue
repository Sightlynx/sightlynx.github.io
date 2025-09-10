<template>
  <div class="min-h-screen bg-darker-teal">
    <Header />
    <Hero />
    <Services />
    <Technologies />
    <Pricing />
    <Presentation />
    <Contact />
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Header from '~/widgets/header/Header.vue';
import Footer from '~/widgets/footer/Footer.vue';
import Hero from '~/features/hero/Hero.vue';
import Services from '~/features/services/Services.vue';
import Technologies from '~/features/technologies/Technologies.vue';
import Pricing from '~/features/pricing/Pricing.vue';
import Presentation from '~/features/presentation/Presentation.vue';
import Contact from '~/features/contact/Contact.vue';
</script>
