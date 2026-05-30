import { Link } from 'react-router-dom';
import Container from '../components/ui/Container/Container';
import Button from '../components/ui/Button/Button';
import Badge from '../components/ui/Badge/Badge';
import Card from '../components/ui/Card/Card';
import Input from '../components/ui/Input/Input';
import SectionTitle from '../components/ui/SectionTitle/SectionTitle';
import Navbar from '../components/sections/Navbar/Navbar';
import styles from './DesignSystem.module.css';

const colorScales = [
  { name: 'Primary (Indigo)', prefix: 'color-primary', steps: [50,100,200,300,400,500,600,700,800,900,950] },
  { name: 'Secondary (Violet)', prefix: 'color-secondary', steps: [50,100,200,300,400,500,600,700,800,900,950] },
  { name: 'Accent (Amber)', prefix: 'color-accent', steps: [50,100,200,300,400,500,600,700,800,900,950] },
  { name: 'Neutral (Gray)', prefix: 'color-neutral', steps: [50,100,200,300,400,500,600,700,800,900,950] },
];

const typeSizes = [
  { token: '--font-size-xs', label: 'XS' },
  { token: '--font-size-sm', label: 'SM' },
  { token: '--font-size-base', label: 'Base' },
  { token: '--font-size-lg', label: 'LG' },
  { token: '--font-size-xl', label: 'XL' },
  { token: '--font-size-2xl', label: '2XL' },
  { token: '--font-size-3xl', label: '3XL' },
  { token: '--font-size-4xl', label: '4XL' },
  { token: '--font-size-5xl', label: '5XL' },
  { token: '--font-size-6xl', label: '6XL' },
];

const spacingValues = [1,2,3,4,5,6,8,10,12,16,20,24];
const shadowLevels = ['xs','sm','md','lg','xl','2xl'];
const radiusLevels = ['sm','md','lg','xl','2xl','full'];

export default function DesignSystem() {
  return (
    <>
      <Navbar />
      <div className={styles.page}>
      {}
      <nav className={styles.sidebar}>
        <h3 className={styles.sidebarTitle}>Design System</h3>
        <ul className={styles.sidebarNav}>
          {['Colores','Tipografía','Espaciado','Sombras','Bordes','Botones','Inputs','Cards','Badges'].map(s => (
            <li key={s}><a href={`#${s.toLowerCase()}`} className={styles.sidebarLink}>{s}</a></li>
          ))}
        </ul>
      </nav>

      {}
      <main className={styles.main}>
        <Container size="lg">
          <div className={styles.header}>
            <h1 className={styles.pageTitle}>Design System</h1>
            <p className={styles.pageSubtitle}>Tokens, componentes y guías visuales del proyecto.</p>
          </div>

          {}
          <section id="colores" className={styles.section}>
            <h2 className={styles.sectionTitle}>Colores</h2>
            {colorScales.map(scale => (
              <div key={scale.name} className={styles.colorGroup}>
                <h3 className={styles.groupTitle}>{scale.name}</h3>
                <div className={styles.swatchGrid}>
                  {scale.steps.map(step => (
                    <div key={step} className={styles.swatch}>
                      <div
                        className={styles.swatchColor}
                        style={{ background: `var(--${scale.prefix}-${step})` }}
                      />
                      <span className={styles.swatchLabel}>{step}</span>
                      <code className={styles.swatchToken}>--{scale.prefix}-{step}</code>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {}
            <div className={styles.colorGroup}>
              <h3 className={styles.groupTitle}>Feedback</h3>
              <div className={styles.swatchGrid}>
                {[{name:'Success',v:'--color-success'},{name:'Warning',v:'--color-warning'},{name:'Error',v:'--color-error'}].map(c => (
                  <div key={c.name} className={styles.swatch}>
                    <div className={styles.swatchColor} style={{ background: `var(${c.v})` }} />
                    <span className={styles.swatchLabel}>{c.name}</span>
                    <code className={styles.swatchToken}>{c.v}</code>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {}
          <section id="tipografía" className={styles.section}>
            <h2 className={styles.sectionTitle}>Tipografía</h2>
            <div className={styles.typeGroup}>
              <h3 className={styles.groupTitle}>Font Families</h3>
              <p style={{ fontFamily: 'var(--font-family-heading)', fontSize: 'var(--font-size-2xl)' }}>
                Outfit — Heading Font
              </p>
              <p style={{ fontFamily: 'var(--font-family-body)', fontSize: 'var(--font-size-lg)' }}>
                Inter — Body Font
              </p>
            </div>
            <div className={styles.typeGroup}>
              <h3 className={styles.groupTitle}>Scale</h3>
              {typeSizes.map(t => (
                <div key={t.token} className={styles.typeRow}>
                  <code className={styles.typeToken}>{t.label}</code>
                  <span style={{ fontSize: `var(${t.token})`, fontFamily: 'var(--font-family-heading)' }}>
                    The quick brown fox jumps over the lazy dog
                  </span>
                </div>
              ))}
            </div>
          </section>

          {}
          <section id="espaciado" className={styles.section}>
            <h2 className={styles.sectionTitle}>Espaciado</h2>
            <div className={styles.spacingList}>
              {spacingValues.map(v => (
                <div key={v} className={styles.spacingRow}>
                  <code className={styles.spacingToken}>--space-{v}</code>
                  <div className={styles.spacingBar} style={{ width: `var(--space-${v})` }} />
                </div>
              ))}
            </div>
          </section>

          {}
          <section id="sombras" className={styles.section}>
            <h2 className={styles.sectionTitle}>Sombras</h2>
            <div className={styles.shadowGrid}>
              {shadowLevels.map(l => (
                <div key={l} className={styles.shadowBox} style={{ boxShadow: `var(--shadow-${l})` }}>
                  <code>--shadow-{l}</code>
                </div>
              ))}
              <div className={styles.shadowBox} style={{ boxShadow: 'var(--shadow-glow-primary)' }}>
                <code>--shadow-glow-primary</code>
              </div>
              <div className={styles.shadowBox} style={{ boxShadow: 'var(--shadow-glow-accent)' }}>
                <code>--shadow-glow-accent</code>
              </div>
            </div>
          </section>

          {}
          <section id="bordes" className={styles.section}>
            <h2 className={styles.sectionTitle}>Bordes</h2>
            <div className={styles.radiusGrid}>
              {radiusLevels.map(l => (
                <div key={l} className={styles.radiusBox} style={{ borderRadius: `var(--radius-${l})` }}>
                  <code>--radius-{l}</code>
                </div>
              ))}
            </div>
          </section>

          {}
          <section id="botones" className={styles.section}>
            <h2 className={styles.sectionTitle}>Botones</h2>
            <div className={styles.componentGroup}>
              <h3 className={styles.groupTitle}>Variantes</h3>
              <div className={styles.componentRow}>
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
            </div>
            <div className={styles.componentGroup}>
              <h3 className={styles.groupTitle}>Tamaños</h3>
              <div className={styles.componentRow}>
                <Button variant="primary" size="sm">Small</Button>
                <Button variant="primary" size="md">Medium</Button>
                <Button variant="primary" size="lg">Large</Button>
              </div>
            </div>
            <div className={styles.componentGroup}>
              <h3 className={styles.groupTitle}>Estados</h3>
              <div className={styles.componentRow}>
                <Button variant="primary" disabled>Disabled</Button>
              </div>
            </div>
          </section>

          {}
          <section id="inputs" className={styles.section}>
            <h2 className={styles.sectionTitle}>Inputs</h2>
            <div className={styles.inputGrid}>
              <Input label="Default" name="ds-default" value="" onChange={() => {}} />
              <Input label="With value" name="ds-filled" value="Hello World" onChange={() => {}} />
              <Input label="With error" name="ds-error" value="bad" error="Este campo tiene un error" onChange={() => {}} />
              <Input label="Textarea" name="ds-textarea" value="" textarea onChange={() => {}} />
            </div>
          </section>

          {}
          <section id="cards" className={styles.section}>
            <h2 className={styles.sectionTitle}>Cards</h2>
            <div className={styles.cardGrid}>
              <Card variant="default">
                <h4>Default Card</h4>
                <p style={{color:'var(--color-text-secondary)',fontSize:'var(--font-size-sm)',marginTop:'var(--space-2)'}}>Surface background con borde sutil.</p>
              </Card>
              <Card variant="glass">
                <h4>Glass Card</h4>
                <p style={{color:'var(--color-text-secondary)',fontSize:'var(--font-size-sm)',marginTop:'var(--space-2)'}}>Efecto glassmorphism con backdrop-filter.</p>
              </Card>
              <Card variant="elevated">
                <h4>Elevated Card</h4>
                <p style={{color:'var(--color-text-secondary)',fontSize:'var(--font-size-sm)',marginTop:'var(--space-2)'}}>Elevación con sombra prominente.</p>
              </Card>
              <Card variant="glass" hoverable>
                <h4>Hoverable Card</h4>
                <p style={{color:'var(--color-text-secondary)',fontSize:'var(--font-size-sm)',marginTop:'var(--space-2)'}}>Se eleva al pasar el cursor.</p>
              </Card>
            </div>
          </section>

          {}
          <section id="badges" className={styles.section}>
            <h2 className={styles.sectionTitle}>Badges</h2>
            <div className={styles.componentRow}>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="accent">Accent</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="neutral">Neutral</Badge>
            </div>
          </section>

          {}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Section Titles</h2>
            <div style={{ marginBottom: 'var(--space-8)' }}>
              <SectionTitle
                badge="Badge"
                title="Centrado con Badge"
                subtitle="Subtítulo descriptivo para la sección."
                align="center"
              />
            </div>
            <SectionTitle
              title="Alineado a la izquierda"
              subtitle="Sin badge, alineación alternativa."
              align="left"
            />
          </section>
        </Container>
      </main>
      </div>
    </>
  );
}
