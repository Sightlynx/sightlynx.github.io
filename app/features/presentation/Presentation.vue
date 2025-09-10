<template>
  <Section
    id="presentation"
    background="default"
    padding="xl"
    class="relative overflow-hidden"
  >
    <!-- 3D Background Elements -->
    <div class="absolute inset-0 pointer-events-none">
      <!-- Floating document elements -->
      <div
        class="absolute top-16 right-16 w-28 h-28 bg-green-400/6 rounded-full blur-3xl animate-float transform-gpu"
      ></div>
      <div
        class="absolute bottom-24 left-16 w-20 h-20 bg-slate-400/6 rounded-full blur-2xl animate-float-delayed transform-gpu"
      ></div>
      <div
        class="absolute top-1/2 left-1/2 w-16 h-16 bg-green-500/8 rounded-full blur-xl animate-float-slow transform-gpu"
      ></div>

      <!-- 3D Document icons -->
      <div
        class="absolute top-1/3 left-1/4 w-8 h-8 bg-green-400/15 transform-gpu rotate-12 animate-spin-slow"
      ></div>
      <div
        class="absolute bottom-1/3 right-1/3 w-6 h-6 bg-slate-400/15 transform-gpu rotate-45 animate-pulse delay-300"
      ></div>

      <!-- 3D Lines -->
      <div
        class="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-green-400/8 to-transparent transform-gpu rotate-1"
      ></div>
    </div>
    <Container>
      <div class="text-center mb-16">
        <h2 class="text-5xl font-bold text-white mb-6">Our Presentation</h2>
        <p class="text-xl text-slate-300 max-w-3xl mx-auto">
          Download our comprehensive presentation to learn more about our
          services and capabilities
        </p>
      </div>

      <div class="max-w-4xl mx-auto">
        <div
          class="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-12 border border-slate-700"
        >
          <div class="grid lg:grid-cols-2 gap-12 items-center">
            <div class="space-y-8">
              <div
                class="w-20 h-20 bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto lg:mx-0"
              >
                <Icon
                  name="heroicons:document-arrow-down"
                  class="w-10 h-10 text-green-400"
                />
              </div>

              <div>
                <h3 class="text-3xl font-bold text-white mb-4">
                  SightLynx Presentation
                </h3>
                <p class="text-slate-300 text-lg mb-6">
                  Get detailed insights into our services, technologies, and
                  approach to delivering exceptional IT solutions for your
                  business.
                </p>

                <div class="space-y-4">
                  <div class="flex items-center space-x-3">
                    <Icon
                      name="heroicons:check-circle"
                      class="w-5 h-5 text-green-400 flex-shrink-0"
                    />
                    <span class="text-slate-300"
                      >Complete service overview</span
                    >
                  </div>
                  <div class="flex items-center space-x-3">
                    <Icon
                      name="heroicons:check-circle"
                      class="w-5 h-5 text-green-400 flex-shrink-0"
                    />
                    <span class="text-slate-300">Technology stack details</span>
                  </div>
                  <div class="flex items-center space-x-3">
                    <Icon
                      name="heroicons:check-circle"
                      class="w-5 h-5 text-green-400 flex-shrink-0"
                    />
                    <span class="text-slate-300"
                      >Case studies and examples</span
                    >
                  </div>
                  <div class="flex items-center space-x-3">
                    <Icon
                      name="heroicons:check-circle"
                      class="w-5 h-5 text-green-400 flex-shrink-0"
                    />
                    <span class="text-slate-300">Pricing and packages</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="text-center lg:text-left">
              <div
                class="bg-slate-700/50 rounded-2xl p-8 border border-slate-600"
              >
                <div
                  class="w-16 h-16 bg-red-500/20 rounded-xl flex items-center justify-center mx-auto lg:mx-0 mb-6"
                >
                  <Icon
                    name="heroicons:document-text"
                    class="w-8 h-8 text-red-400"
                  />
                </div>

                <h4 class="text-xl font-semibold text-white mb-2">
                  SightLynx.pdf
                </h4>
                <p class="text-slate-400 mb-6">Complete company presentation</p>

                <Button
                  variant="primary"
                  size="lg"
                  @click="downloadPresentation"
                  class="w-full lg:w-auto"
                >
                  <Icon name="heroicons:arrow-down-tray" class="w-5 h-5 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import Button from '~/shared/ui/Button/Button.vue';
import Container from '~/shared/ui/Container/Container.vue';
import Section from '~/shared/ui/Section/Section.vue';

const downloadPresentation = () => {
  // Create a temporary link element to trigger download
  const link = document.createElement('a');
  link.href = '/Sightlynx.pdf';
  link.download = 'SightLynx-Presentation.pdf';
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
</script>
