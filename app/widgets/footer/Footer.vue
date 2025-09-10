<template>
  <footer class="bg-slate-900 text-white py-16">
    <Container>
      <div class="grid md:grid-cols-4 gap-8 mb-12">
        <div>
          <div class="flex items-center space-x-3 mb-6">
            <img src="/Logo.png" alt="Sightlynx Logo" class="w-10 h-10" />
            <span class="text-2xl font-bold">Sightlynx</span>
          </div>
          <p class="text-slate-400 mb-6">
            Professional IT solutions for your business. Design, development,
            automation.
          </p>
          <div class="flex space-x-4">
            <a
              href="mailto:info@sightlynx.com"
              class="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-green-500 transition-colors"
            >
              <Icon name="heroicons:envelope" class="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/company/sightlynx"
              target="_blank"
              class="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-green-500 transition-colors"
            >
              <Icon name="heroicons:user-group" class="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 class="font-semibold mb-6 text-green-400">Services</h3>
          <ul class="space-y-3 text-slate-400">
            <li>
              <a href="#" class="hover:text-white transition-colors">Design</a>
            </li>
            <li>
              <a href="#" class="hover:text-white transition-colors"
                >Development</a
              >
            </li>
            <li>
              <a href="#" class="hover:text-white transition-colors"
                >Automation</a
              >
            </li>
            <li>
              <a href="#" class="hover:text-white transition-colors"
                >Integrations</a
              >
            </li>
          </ul>
        </div>

        <div>
          <h3 class="font-semibold mb-6 text-green-400">Technologies</h3>
          <ul class="space-y-3 text-slate-400">
            <li>
              <a href="#" class="hover:text-white transition-colors">Vue</a>
            </li>
            <li>
              <a href="#" class="hover:text-white transition-colors">Node.js</a>
            </li>
            <li>
              <a href="#" class="hover:text-white transition-colors">Figma</a>
            </li>
            <li>
              <a href="#" class="hover:text-white transition-colors">Docker</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="font-semibold mb-6 text-green-400">Contact</h3>
          <ul class="space-y-3 text-slate-400">
            <li>
              <a
                href="mailto:info@sightlynx.com"
                class="hover:text-white transition-colors"
              >
                info@sightlynx.com
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/company/sightlynx"
                target="_blank"
                class="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center"
      >
        <p class="text-slate-400">
          &copy; 2024 Sightlynx. All rights reserved.
        </p>
        <div class="flex space-x-6 mt-4 md:mt-0">
          <a href="#" class="text-slate-400 hover:text-white transition-colors"
            >Privacy Policy</a
          >
          <a href="#" class="text-slate-400 hover:text-white transition-colors"
            >Terms of Service</a
          >
        </div>
      </div>
    </Container>
  </footer>
</template>

<script setup lang="ts">
import Container from '~/shared/ui/Container/Container.vue';
</script>
