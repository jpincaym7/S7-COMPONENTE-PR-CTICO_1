import Badge from '../../ui/Badge/Badge';
import Button from '../../ui/Button/Button';
import Container from '../../ui/Container/Container';
import { heroContent } from '../../../data/content';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      {}
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.orb3} />

      <Container size="md">
        <div className={styles.content}>
          <Badge variant="accent">{heroContent.badge}</Badge>
          <h1 className={styles.title}>
            {heroContent.title} <br />
            <span className="text-gradient">Inteligencia Artificial</span>
          </h1>
          <p className={styles.subtitle}>{heroContent.subtitle}</p>
          <div className={styles.actions}>
            <Button variant="primary" size="lg" href="#contact">
              {heroContent.ctaPrimary}
            </Button>
            <Button variant="secondary" size="lg" href="#features">
              {heroContent.ctaSecondary}
            </Button>
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>10K+</span>
              <span className={styles.statLabel}>Equipos activos</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNumber}>99.9%</span>
              <span className={styles.statLabel}>Uptime</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNumber}>4.9★</span>
              <span className={styles.statLabel}>Valoración</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
