import styles from './SectionTitle.module.css';
import Badge from '../Badge/Badge';

export default function SectionTitle({ title, subtitle, align = 'center', badge, light = false }) {
  return (
    <div className={`${styles.wrapper} ${styles[align]} ${light ? styles.light : ''}`}>
      {badge && <Badge variant="primary">{badge}</Badge>}
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.underline} />
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}
