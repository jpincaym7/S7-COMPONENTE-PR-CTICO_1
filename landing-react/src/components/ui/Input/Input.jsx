import styles from './Input.module.css';

export default function Input({
  type = 'text',
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  placeholder = ' ',
  required = false,
  textarea = false,
}) {
  const Tag = textarea ? 'textarea' : 'input';
  const hasValue = value && value.length > 0;

  return (
    <div className={`${styles.wrapper} ${error ? styles.hasError : ''}`}>
      <div className={styles.inputContainer}>
        <Tag
          className={`${styles.input} ${textarea ? styles.textarea : ''} ${hasValue ? styles.filled : ''}`}
          type={!textarea ? type : undefined}
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          rows={textarea ? 4 : undefined}
        />
        {label && (
          <label className={styles.label} htmlFor={name}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}
      </div>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
