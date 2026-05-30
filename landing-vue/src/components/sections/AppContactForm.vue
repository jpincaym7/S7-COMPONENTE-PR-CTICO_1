<template>
  <section id="contact" class="section relative overflow-hidden py-24">
    <div class="absolute inset-0 z-0 opacity-40 pointer-events-none" style="background: var(--gradient-card);"></div>
    <AppContainer class="relative z-10">
      <div ref="target" class="contact-content">
        <SectionTitle
          title="Hablemos de tus Finanzas"
          subtitle="¿Tienes dudas sobre como empezar a invertir? Nuestro equipo de expertos esta aqui para guiarte en tu camino hacia la libertad financiera."
          :class="{ 'animate-fade-in-up': isVisible }"
        />

        <AppCard
          variant="glass"
          class="max-w-[600px] mx-auto w-full mx-4 sm:mx-auto"
          :class="{ 'animate-fade-in-up': isVisible }"
        >
          <div v-if="isSubmitted" class="text-center py-8 flex flex-col items-center gap-4">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-success"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            <h3 class="font-heading text-2xl font-bold text-success">¡Mensaje Enviado!</h3>
            <p class="text-text-secondary mb-4">Gracias por contactarnos. Un asesor se comunicara contigo pronto.</p>
            <AppButton variant="outline" @click="resetForm">Enviar otro mensaje</AppButton>
          </div>

          <form v-else @submit.prevent="onSubmit" novalidate>
            <fieldset class="flex flex-col gap-6 border-none p-0 m-0">
              <legend class="sr-only">Formulario de contacto Zenith</legend>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <AppInput
                  label="Nombre"
                  name="name"
                  v-model="values.name"
                  :error="touched.name ? errors.name : ''"
                  @blur="handleBlur('name')"
                  required
                />
                <AppInput
                  label="Email"
                  name="email"
                  type="email"
                  v-model="values.email"
                  :error="touched.email ? errors.email : ''"
                  @blur="handleBlur('email')"
                  required
                />
              </div>
              
              <div class="relative">
                <label class="sr-only" for="subject">Asunto</label>
                <select
                  id="subject"
                  name="subject"
                  v-model="values.subject"
                  class="w-full p-4 text-base font-body text-text-primary bg-surface border border-border rounded-lg outline-none transition-all cursor-pointer focus:border-primary-400 focus:shadow-[0_0_0_3px_rgba(100,116,139,0.15)] appearance-none"
                  required
                >
                  <option value="" disabled>Selecciona un asunto...</option>
                  <option value="consulta">Consulta general</option>
                  <option value="soporte">Soporte tecnico</option>
                  <option value="alianza">Alianza comercial</option>
                </select>
              </div>

              <AppInput
                label="Tu mensaje"
                name="message"
                v-model="values.message"
                @blur="handleBlur('message')"
                :error="touched.message ? errors.message : ''"
                required
                textarea
              />

              <AppButton
                type="submit"
                variant="primary"
                size="lg"
                class="w-full mt-2"
                :disabled="isSubmitting || !isValid"
              >
                <span v-if="isSubmitting">Enviando...</span>
                <span v-else>Enviar Mensaje</span>
              </AppButton>
            </fieldset>
          </form>
        </AppCard>
      </div>
    </AppContainer>
  </section>
</template>

<script setup>
import { useForm } from '../../composables/useForm';
import { useIntersectionObserver } from '../../composables/useIntersectionObserver';
import { isRequired, isEmail, minLength } from '../../utils/validators';
import AppContainer from '../ui/AppContainer.vue';
import AppCard from '../ui/AppCard.vue';
import AppInput from '../ui/AppInput.vue';
import AppButton from '../ui/AppButton.vue';
import SectionTitle from '../ui/SectionTitle.vue';

const { target, isVisible } = useIntersectionObserver({ threshold: 0.1 });

const {
  values, errors, touched, isValid, isSubmitting, isSubmitted,
  handleBlur, handleSubmit, resetForm
} = useForm(
  { name: '', email: '', subject: '', message: '' },
  {
    name: [isRequired],
    email: [isEmail],
    subject: [isRequired],
    message: [isRequired, (val) => minLength(val, 10)]
  }
);

const onSubmit = handleSubmit(async (formValues) => {
  await new Promise(resolve => setTimeout(resolve, 1500));
});
</script>
