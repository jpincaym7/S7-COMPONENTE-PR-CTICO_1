import styles from './Card.module.css';

export default function Card({
  variant = 'default',
  hoverable = false,
  children,
  className = '',
}) {
  const classes = [
    styles.card,
    styles[variant],
    hoverable ? styles.hoverable : '',
    className,
  ].filter(Boolean).join(' ');

  return <article className={classes}>{children}</article>;
}
