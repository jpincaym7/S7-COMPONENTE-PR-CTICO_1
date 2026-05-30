import SectionTitle from '../../ui/SectionTitle/SectionTitle';
import Card from '../../ui/Card/Card';
import Container from '../../ui/Container/Container';
import { testimonials } from '../../../data/content';
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver';
import styles from './Testimonials.module.css';

function TestimonialCard({ testimonial, index }) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      style={{ animationDelay: `${index * 0.15}s` }}
      className={`${styles.cardWrap} ${isVisible ? styles.visible : ''}`}
    >
      <Card variant="glass" hoverable>
        <div className={styles.stars}>
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none" style={{ color: 'var(--color-accent-400)', marginRight: '2px' }}>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          ))}
        </div>
        <p className={styles.quote}>"{testimonial.quote}"</p>
        <div className={styles.author}>
          <div className={styles.avatar}>{testimonial.initial}</div>
          <div>
            <p className={styles.name}>{testimonial.name}</p>
            <p className={styles.role}>{testimonial.role}, {testimonial.company}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <Container size="md">
        <SectionTitle
          badge="Testimonios"
          title="Lo que dicen nuestros usuarios"
          subtitle="Miles de equipos confían en NovaSphere para transformar su productividad diaria."
        />
        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
