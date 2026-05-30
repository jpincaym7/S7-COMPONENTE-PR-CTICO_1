<template>
  <div class="landing-page">
    <AppNavbar />
    <main>
      <AppHero />
      <AppFeatures />
      <AppPricing />
      <AppTestimonials />
      <AppContactForm />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import AppNavbar from '../components/sections/AppNavbar.vue';
import AppHero from '../components/sections/AppHero.vue';
import AppFeatures from '../components/sections/AppFeatures.vue';
import AppPricing from '../components/sections/AppPricing.vue';
import AppTestimonials from '../components/sections/AppTestimonials.vue';
import AppContactForm from '../components/sections/AppContactForm.vue';
import AppFooter from '../components/sections/AppFooter.vue';
</script>
