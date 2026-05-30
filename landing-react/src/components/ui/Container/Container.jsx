import styles from './Container.module.css';

export default function Container({ size = 'md', children, className = '' }) {
  return (
    <div className={`${styles.container} ${styles[size]} ${className}`}>
      {children}
    </div>
  );
}
