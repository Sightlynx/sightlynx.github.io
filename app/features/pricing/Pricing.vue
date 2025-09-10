<template>
  <Section id="pricing" background="default" padding="xl">
    <Container>
      <div class="text-center mb-20">
        <h2 class="text-5xl font-bold text-white mb-6">Pricing</h2>
        <p class="text-xl text-slate-300">
          Transparent pricing for all projects
        </p>
      </div>

      <div class="max-w-4xl mx-auto">
        <div
          class="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-12 border border-slate-700"
        >
          <div class="text-center mb-12">
            <h3 class="text-4xl font-bold text-green-400 mb-6">Rates</h3>
            <div class="space-y-4">
              <p class="text-2xl text-white">
                We charge
                <span class="text-green-400 font-bold">$59 per hour</span> for
                design and development services
              </p>
              <p class="text-xl text-slate-300">
                or
                <span class="text-green-400 font-bold">$9,000 per month</span>
                based on 160 working hours
              </p>
            </div>
          </div>

          <div class="bg-slate-700/50 rounded-2xl p-8 mb-8">
            <h4 class="text-xl font-semibold text-white mb-4">
              Special Conditions
            </h4>
            <p class="text-slate-300 leading-relaxed">
              Projects that require only design or only coding assistance are
              negotiable and will cost less than the rate mentioned above
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-8">
            <div class="text-center p-6 bg-slate-700/30 rounded-xl">
              <div class="text-3xl font-bold text-green-400 mb-2">$59</div>
              <div class="text-slate-300">per hour</div>
            </div>
            <div class="text-center p-6 bg-slate-700/30 rounded-xl">
              <div class="text-3xl font-bold text-green-400 mb-2">$9,000</div>
              <div class="text-slate-300">per month (160 hours)</div>
            </div>
            <div class="text-center p-6 bg-slate-700/30 rounded-xl">
              <div class="text-3xl font-bold text-green-400 mb-2">
                Negotiable
              </div>
              <div class="text-slate-300">design or code only</div>
            </div>
          </div>

          <div class="text-center mt-12">
            <Button
              variant="primary"
              size="lg"
              @click="handleDiscussProject"
              class="transform transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <Icon
                name="heroicons:chat-bubble-left-right"
                class="w-5 h-5 inline mr-2"
              />
              Discuss Project
            </Button>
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

const handleDiscussProject = () => {
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    // Добавляем небольшую задержку для визуальной обратной связи
    setTimeout(() => {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }
};
</script>
