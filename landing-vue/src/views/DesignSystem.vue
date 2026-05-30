<template>
  <div class="design-system min-h-screen bg-bg">
    <AppNavbar />
    
    <div class="pt-24 lg:pt-32 flex flex-col md:flex-row max-w-[1440px] mx-auto w-full">
      
      <aside class="w-full md:w-64 shrink-0 p-6 md:p-8 border-b md:border-b-0 md:border-r border-border md:min-h-screen md:sticky md:top-24 bg-surface z-10">
        <h2 class="font-heading font-bold text-xl mb-6 text-text-primary">Tokens</h2>
        <nav class="flex flex-col gap-2">
          <a href="#colors" class="ds-nav-link">Colores</a>
          <a href="#typography" class="ds-nav-link">Tipografia</a>
          <a href="#spacing" class="ds-nav-link">Espaciado</a>
          <a href="#shadows" class="ds-nav-link">Sombras</a>
          <a href="#borders" class="ds-nav-link">Bordes</a>
          
          <h2 class="font-heading font-bold text-xl mt-8 mb-4 text-text-primary">Componentes</h2>
          <a href="#buttons" class="ds-nav-link">Botones</a>
          <a href="#inputs" class="ds-nav-link">Inputs</a>
          <a href="#cards" class="ds-nav-link">Cards</a>
          <a href="#badges" class="ds-nav-link">Badges</a>
        </nav>
      </aside>

      <main class="flex-1 p-6 md:p-12 lg:p-16 max-w-5xl mx-auto w-full">
        <div class="mb-16">
          <h1 class="font-heading font-bold text-3xl md:text-4xl mb-4 text-text-primary">Design System</h1>
          <p class="text-text-secondary text-base md:text-lg">Guia de estilos y componentes para Zenith Finance.</p>
        </div>

        <!-- COLORS -->
        <section id="colors" class="mb-20">
          <h2 class="section-heading">Colores</h2>
          
          <div class="mb-12">
            <h3 class="subsection-heading">Slate (Primary)</h3>
            <div class="color-grid">
              <div v-for="n in [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]" :key="`p${n}`" class="color-swatch-container">
                <div class="color-swatch" :style="{ backgroundColor: `var(--color-primary-${n})` }"></div>
                <div class="color-label">{{ n }}</div>
              </div>
            </div>
          </div>

          <div class="mb-12">
            <h3 class="subsection-heading">Cyan (Secondary)</h3>
            <div class="color-grid">
              <div v-for="n in [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]" :key="`s${n}`" class="color-swatch-container">
                <div class="color-swatch" :style="{ backgroundColor: `var(--color-secondary-${n})` }"></div>
                <div class="color-label">{{ n }}</div>
              </div>
            </div>
          </div>

          <div class="mb-12">
            <h3 class="subsection-heading">Amber (Accent)</h3>
            <div class="color-grid">
              <div v-for="n in [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]" :key="`a${n}`" class="color-swatch-container">
                <div class="color-swatch" :style="{ backgroundColor: `var(--color-accent-${n})` }"></div>
                <div class="color-label">{{ n }}</div>
              </div>
            </div>
          </div>

          <div class="mb-12">
            <h3 class="subsection-heading">Cool Gray (Neutral)</h3>
            <div class="color-grid">
              <div v-for="n in [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]" :key="`n${n}`" class="color-swatch-container">
                <div class="color-swatch" :style="{ backgroundColor: `var(--color-neutral-${n})` }"></div>
                <div class="color-label">{{ n }}</div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 class="subsection-heading">Feedback</h3>
            <div class="flex gap-4 flex-wrap">
              <div class="color-swatch-container">
                <div class="color-swatch" style="background-color: var(--color-success)"></div>
                <div class="color-label">Success</div>
              </div>
              <div class="color-swatch-container">
                <div class="color-swatch" style="background-color: var(--color-warning)"></div>
                <div class="color-label">Warning</div>
              </div>
              <div class="color-swatch-container">
                <div class="color-swatch" style="background-color: var(--color-error)"></div>
                <div class="color-label">Error</div>
              </div>
            </div>
          </div>
        </section>

        <!-- TYPOGRAPHY -->
        <section id="typography" class="mb-20">
          <h2 class="section-heading">Tipografia</h2>
          
          <div class="mb-12">
            <h3 class="subsection-heading">Heading Font (Outfit)</h3>
            <div class="flex flex-col gap-6">
              <div class="flex items-baseline gap-4">
                <span class="w-16 text-text-muted text-sm shrink-0">6xl</span>
                <span class="font-heading font-bold" style="font-size: var(--font-size-6xl)">Heading 1</span>
              </div>
              <div class="flex items-baseline gap-4">
                <span class="w-16 text-text-muted text-sm shrink-0">5xl</span>
                <span class="font-heading font-bold" style="font-size: var(--font-size-5xl)">Heading 2</span>
              </div>
              <div class="flex items-baseline gap-4">
                <span class="w-16 text-text-muted text-sm shrink-0">4xl</span>
                <span class="font-heading font-bold" style="font-size: var(--font-size-4xl)">Heading 3</span>
              </div>
              <div class="flex items-baseline gap-4">
                <span class="w-16 text-text-muted text-sm shrink-0">3xl</span>
                <span class="font-heading font-bold" style="font-size: var(--font-size-3xl)">Heading 4</span>
              </div>
            </div>
          </div>

          <div>
            <h3 class="subsection-heading">Body Font (Inter)</h3>
            <div class="flex flex-col gap-6">
              <div class="flex items-baseline gap-4">
                <span class="w-16 text-text-muted text-sm shrink-0">xl</span>
                <span class="font-body" style="font-size: var(--font-size-xl)">Texto destacado para subtitulos.</span>
              </div>
              <div class="flex items-baseline gap-4">
                <span class="w-16 text-text-muted text-sm shrink-0">lg</span>
                <span class="font-body" style="font-size: var(--font-size-lg)">Texto grande para parrafos importantes.</span>
              </div>
              <div class="flex items-baseline gap-4">
                <span class="w-16 text-text-muted text-sm shrink-0">base</span>
                <span class="font-body" style="font-size: var(--font-size-base)">Texto base para la mayoria del contenido.</span>
              </div>
              <div class="flex items-baseline gap-4">
                <span class="w-16 text-text-muted text-sm shrink-0">sm</span>
                <span class="font-body" style="font-size: var(--font-size-sm)">Texto pequeño para meta datos.</span>
              </div>
              <div class="flex items-baseline gap-4">
                <span class="w-16 text-text-muted text-sm shrink-0">xs</span>
                <span class="font-body" style="font-size: var(--font-size-xs)">Texto extra pequeño para etiquetas.</span>
              </div>
            </div>
          </div>
        </section>

        <!-- BUTTONS -->
        <section id="buttons" class="mb-20">
          <h2 class="section-heading">Botones</h2>
          
          <div class="flex flex-col gap-8">
            <div>
              <h3 class="text-sm font-semibold text-text-muted mb-4 uppercase tracking-wider">Variantes (Medium)</h3>
              <div class="flex flex-wrap gap-4 items-center">
                <AppButton variant="primary">Primary Button</AppButton>
                <AppButton variant="secondary">Secondary Button</AppButton>
                <AppButton variant="outline">Outline Button</AppButton>
                <AppButton variant="ghost">Ghost Button</AppButton>
                <AppButton variant="primary" disabled>Disabled</AppButton>
              </div>
            </div>
            
            <div>
              <h3 class="text-sm font-semibold text-text-muted mb-4 uppercase tracking-wider">Tamaños (Primary)</h3>
              <div class="flex flex-wrap gap-4 items-center">
                <AppButton variant="primary" size="sm">Small</AppButton>
                <AppButton variant="primary" size="md">Medium</AppButton>
                <AppButton variant="primary" size="lg">Large</AppButton>
              </div>
            </div>
          </div>
        </section>

        <!-- INPUTS -->
        <section id="inputs" class="mb-20">
          <h2 class="section-heading">Inputs</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
            <AppInput label="Input Default" name="input1" />
            <AppInput label="Input con Valor" name="input2" modelValue="info@zenith.com" />
            <AppInput label="Input Requerido" name="input3" required />
            <AppInput label="Input con Error" name="input4" error="Este correo ya esta registrado." modelValue="error@zenith.com" />
          </div>
        </section>

        <!-- BADGES -->
        <section id="badges" class="mb-20">
          <h2 class="section-heading">Badges</h2>
          <div class="flex flex-wrap gap-4">
            <AppBadge variant="primary">Primary</AppBadge>
            <AppBadge variant="accent">Accent</AppBadge>
            <AppBadge variant="success">Success</AppBadge>
            <AppBadge variant="warning">Warning</AppBadge>
            <AppBadge variant="error">Error</AppBadge>
            <AppBadge variant="neutral">Neutral</AppBadge>
          </div>
        </section>

        <!-- CARDS -->
        <section id="cards" class="mb-20">
          <h2 class="section-heading">Cards</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AppCard variant="default">
              <h3 class="font-heading font-semibold text-lg mb-2">Default Card</h3>
              <p class="text-text-secondary text-sm">Fondo blanco basico con borde sutil. Usado para contenido secundario.</p>
            </AppCard>
            
            <AppCard variant="elevated">
              <h3 class="font-heading font-semibold text-lg mb-2">Elevated Card</h3>
              <p class="text-text-secondary text-sm">Sombra pronunciada. Usado para resaltar elementos importantes como planes.</p>
            </AppCard>
            
            <AppCard variant="glass" class="md:col-span-2 relative overflow-hidden bg-primary-50">
              <div class="relative z-10">
                <h3 class="font-heading font-semibold text-lg mb-2">Glass Card</h3>
                <p class="text-text-secondary text-sm">Efecto translúcido con blur de fondo. Requiere un fondo con color o patrón detras para notar el efecto.</p>
              </div>
            </AppCard>
          </div>
        </section>

      </main>
    </div>
  </div>
</template>

<script setup>
import AppNavbar from '../components/sections/AppNavbar.vue';
import AppButton from '../components/ui/AppButton.vue';
import AppInput from '../components/ui/AppInput.vue';
import AppBadge from '../components/ui/AppBadge.vue';
import AppCard from '../components/ui/AppCard.vue';
</script>

<style scoped>
.ds-nav-link {
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  font-weight: var(--font-weight-medium);
  transition: all var(--transition-fast);
}

.ds-nav-link:hover {
  background: var(--color-primary-50);
  color: var(--color-primary-700);
}

.section-heading {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-8);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
}

.subsection-heading {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-4);
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(64px, 1fr));
  gap: var(--space-4);
}

.color-swatch-container {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.color-swatch {
  width: 100%;
  aspect-ratio: 1;
  border-radius: var(--radius-md);
  border: 1px solid rgba(0,0,0,0.05);
  box-shadow: var(--shadow-sm);
}

.color-label {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  text-align: center;
  font-family: monospace;
}
</style>
