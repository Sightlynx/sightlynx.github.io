<template>
  <Section id="contact" background="darker" padding="xl">
    <Container>
      <div class="text-center mb-16">
        <h2 class="text-5xl font-bold text-white mb-6">
          Ready to Start Your Project?
        </h2>
        <p class="text-xl text-slate-300 max-w-3xl mx-auto">
          Contact us to discuss your project and get a personalized proposal
        </p>
      </div>

      <div class="max-w-4xl mx-auto">
        <div
          class="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-12 border border-slate-700"
        >
          <div class="grid lg:grid-cols-2 gap-12">
            <div class="space-y-8">
              <h3 class="text-3xl font-bold text-white">Contact Us</h3>
              <p class="text-slate-300 text-lg">
                Our team of experts is ready to help you implement any IT
                solutions for your business.
              </p>

              <div class="space-y-6">
                <div
                  v-for="info in contactInfo"
                  :key="info.id"
                  class="flex items-center space-x-4"
                >
                  <div
                    class="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center"
                  >
                    <Icon :name="info.icon" class="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <div class="font-semibold text-white">{{ info.label }}</div>
                    <div class="text-slate-300">{{ info.value }}</div>
                  </div>
                </div>
              </div>
            </div>

            <form class="space-y-6" @submit.prevent="handleSubmit">
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium mb-2 text-white"
                    >Name</label
                  >
                  <input
                    v-model="form.name"
                    @blur="validateField('name')"
                    @input="validateField('name')"
                    type="text"
                    class="w-full px-4 py-3 rounded-lg bg-slate-700 border text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
                    :class="
                      errors.name
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-slate-600'
                    "
                    placeholder="Your name"
                  />
                  <p v-if="errors.name" class="text-red-400 text-sm mt-1">
                    {{ errors.name }}
                  </p>
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2 text-white"
                    >Email</label
                  >
                  <input
                    v-model="form.email"
                    @blur="validateField('email')"
                    @input="validateField('email')"
                    type="email"
                    class="w-full px-4 py-3 rounded-lg bg-slate-700 border text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
                    :class="
                      errors.email
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-slate-600'
                    "
                    placeholder="your@email.com"
                  />
                  <p v-if="errors.email" class="text-red-400 text-sm mt-1">
                    {{ errors.email }}
                  </p>
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium mb-2 text-white"
                  >Company</label
                >
                <input
                  v-model="form.company"
                  @blur="validateField('company')"
                  @input="validateField('company')"
                  type="text"
                  class="w-full px-4 py-3 rounded-lg bg-slate-700 border text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
                  :class="
                    errors.company
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-slate-600'
                  "
                  placeholder="Your company name"
                />
                <p v-if="errors.company" class="text-red-400 text-sm mt-1">
                  {{ errors.company }}
                </p>
              </div>
              <div>
                <label class="block text-sm font-medium mb-2 text-white"
                  >Message</label
                >
                <textarea
                  v-model="form.message"
                  @blur="validateField('message')"
                  @input="validateField('message')"
                  rows="4"
                  class="w-full px-4 py-3 rounded-lg bg-slate-700 border text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors resize-none"
                  :class="
                    errors.message
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-slate-600'
                  "
                  placeholder="Tell us about your project..."
                ></textarea>
                <p v-if="errors.message" class="text-red-400 text-sm mt-1">
                  {{ errors.message }}
                </p>
              </div>

              <!-- Status Message -->
              <div
                v-if="submitMessage"
                class="p-4 rounded-lg"
                :class="{
                  'bg-green-500/20 border border-green-500/30 text-green-400':
                    submitStatus === 'success',
                  'bg-red-500/20 border border-red-500/30 text-red-400':
                    submitStatus === 'error',
                }"
              >
                <div class="flex items-center">
                  <Icon
                    :name="
                      submitStatus === 'success'
                        ? 'heroicons:check-circle'
                        : 'heroicons:exclamation-triangle'
                    "
                    class="w-5 h-5 mr-2"
                  />
                  {{ submitMessage }}
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                class="w-full flex items-center justify-center"
                :disabled="isSubmitting"
              >
                <Icon
                  v-if="isSubmitting"
                  name="heroicons:arrow-path"
                  class="w-5 h-5 mr-2 animate-spin"
                />
                <Icon
                  v-else
                  name="heroicons:paper-airplane"
                  class="w-5 h-5 mr-2"
                />
                <span v-if="isSubmitting">Sending...</span>
                <span v-else>Send Message</span>
              </Button>
            </form>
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
import { contactInfo } from '~/entities/contact/data';
import { contactFormSchema, type ContactForm } from '~/entities/contact/types';

const form = reactive<ContactForm>({
  name: '',
  email: '',
  company: '',
  message: '',
});

const errors = reactive<Partial<Record<keyof ContactForm, string>>>({});
const isSubmitting = ref(false);
const submitStatus = ref<'idle' | 'success' | 'error'>('idle');
const submitMessage = ref('');

const validateField = (field: keyof ContactForm) => {
  try {
    contactFormSchema.pick({ [field]: true }).parse({ [field]: form[field] });
    delete errors[field];
  } catch (error: any) {
    if (error.issues?.[0]) {
      errors[field] = error.issues[0].message;
    }
  }

  // Clear status when user starts typing
  if (submitStatus.value !== 'idle') {
    submitStatus.value = 'idle';
    submitMessage.value = '';
  }
};

const validateForm = () => {
  try {
    contactFormSchema.parse(form);
    return true;
  } catch (error: any) {
    if (error.issues) {
      error.issues.forEach((err: any) => {
        if (err.path?.[0]) {
          errors[err.path[0] as keyof ContactForm] = err.message;
        }
      });
    }
    return false;
  }
};

const handleSubmit = async () => {
  // Clear previous errors and status
  Object.keys(errors).forEach(key => delete errors[key as keyof ContactForm]);
  submitStatus.value = 'idle';
  submitMessage.value = '';

  if (!validateForm()) {
    submitStatus.value = 'error';
    submitMessage.value = 'Please fix the errors above and try again.';
    return;
  }

  isSubmitting.value = true;

  try {
    // Simulate API call with potential error
    await new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate 10% chance of error for demonstration
        if (Math.random() < 0.1) {
          reject(new Error('Network error. Please try again.'));
        } else {
          resolve(true);
        }
      }, 1000);
    });

    // Success
    submitStatus.value = 'success';
    submitMessage.value = 'Thank you! We will contact you soon.';

    // Reset form after success
    Object.assign(form, {
      name: '',
      email: '',
      company: '',
      message: '',
    });
  } catch (error: any) {
    // Error handling
    submitStatus.value = 'error';
    submitMessage.value =
      error.message || 'Something went wrong. Please try again.';
  } finally {
    isSubmitting.value = false;
  }
};
</script>
