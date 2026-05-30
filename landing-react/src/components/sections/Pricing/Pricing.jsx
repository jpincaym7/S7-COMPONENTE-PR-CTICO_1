import SectionTitle from '../../ui/SectionTitle/SectionTitle';
import Card from '../../ui/Card/Card';
import Badge from '../../ui/Badge/Badge';
import Button from '../../ui/Button/Button';
import Container from '../../ui/Container/Container';
import { pricingPlans } from '../../../data/content';
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver';
import styles from './Pricing.module.css';

function PricingCard({ plan, index }) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      style={{ animationDelay: `${index * 0.15}s` }}
      className={`${styles.cardWrap} ${isVisible ? styles.visible : ''} ${plan.highlighted ? styles.highlighted : ''}`}
    >
      <Card variant={plan.highlighted ? 'elevated' : 'glass'}>
        <div className={styles.cardInner}>
          {plan.badge && (
            <div className={styles.badgeWrap}>
              <Badge variant="accent">{plan.badge}</Badge>
            </div>
          )}
          <h3 className={styles.planName}>{plan.name}</h3>
          <div className={styles.priceWrap}>
            <span className={styles.price}>{plan.price}</span>
            {plan.period && <span className={styles.period}>{plan.period}</span>}
          </div>
          <p className={styles.planDesc}>{plan.description}</p>
          <ul className={styles.featureList}>
            {plan.features.map((f, i) => (
              <li key={i} className={styles.featureItem}>
                <span className={styles.check}>✓</span>
                {f}
              </li>
            ))}
          </ul>
          <Button
            variant={plan.highlighted ? 'primary' : 'outline'}
            size="md"
            href="#contact"
          >
            {plan.cta}
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default function Pricing() {
  return (
    <section className={`section ${styles.section}`} id="pricing">
      <Container size="md">
        <SectionTitle
          badge="Precios"
          title="Planes que se adaptan a tu crecimiento"
          subtitle="Comienza gratis y escala cuando estés listo. Sin sorpresas, sin contratos."
        />
        <div className={styles.grid}>
          {pricingPlans.map((plan, i) => (
            <PricingCard key={i} plan={plan} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
