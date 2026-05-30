import SectionTitle from '../../ui/SectionTitle/SectionTitle';
import Card from '../../ui/Card/Card';
import Container from '../../ui/Container/Container';
import { features } from '../../../data/content';
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver';
import styles from './Features.module.css';

function FeatureCard({ feature, index }) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      style={{ animationDelay: `${index * 0.1}s` }}
      className={`${styles.cardWrap} ${isVisible ? styles.visible : ''}`}
    >
      <Card variant="glass" hoverable>
        <div className={styles.iconWrap}>
          <span className={styles.icon} dangerouslySetInnerHTML={{ __html: feature.icon }}></span>
        </div>
        <h3 className={styles.cardTitle}>{feature.title}</h3>
        <p className={styles.cardDesc}>{feature.description}</p>
      </Card>
    </div>
  );
}

export default function Features() {
  return (
    <section className="section" id="features">
      <Container size="md">
        <SectionTitle
          badge="Características"
          title="Todo lo que necesitas para ser más productivo"
          subtitle="Herramientas inteligentes diseñadas para equipos modernos que buscan resultados extraordinarios."
        />
        <div className={styles.grid}>
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
