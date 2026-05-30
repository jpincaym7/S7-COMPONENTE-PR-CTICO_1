import SectionTitle from '../../ui/SectionTitle/SectionTitle';
import Input from '../../ui/Input/Input';
import Button from '../../ui/Button/Button';
import Container from '../../ui/Container/Container';
import { useForm } from '../../../hooks/useForm';
import { isRequired, isEmail, minLength } from '../../../utils/validators';
import styles from './ContactForm.module.css';

const initialValues = { name: '', email: '', subject: '', message: '' };
const validationRules = {
  name: [(v) => isRequired(v), (v) => minLength(v, 2)],
  email: [(v) => isRequired(v), (v) => isEmail(v)],
  subject: [(v) => isRequired(v), (v) => minLength(v, 3)],
  message: [(v) => isRequired(v), (v) => minLength(v, 10)],
};

export default function ContactForm() {
  const {
    values, errors, touched, isSubmitting, isSubmitted,
    handleChange, handleBlur, handleSubmit, resetForm,
  } = useForm(initialValues, validationRules);

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1500));
  };

  if (isSubmitted) {
    return (
      <section className={`section ${styles.section}`} id="contact">
        <Container size="sm">
          <div className={styles.success}>
            <span className={styles.successIcon}>✓</span>
            <h3 className={styles.successTitle}>¡Mensaje enviado!</h3>
            <p className={styles.successText}>Gracias por contactarnos. Te responderemos pronto.</p>
            <Button variant="outline" onClick={resetForm}>Enviar otro mensaje</Button>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className={`section ${styles.section}`} id="contact">
      <div className={styles.bgOrb} />
      <Container size="sm">
        <SectionTitle
          badge="Contacto"
          title="¿Listo para comenzar?"
          subtitle="Escríbenos y descubre cómo NovaSphere puede transformar tu equipo."
        />
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
          <fieldset className={styles.fieldset}>
            <legend className="sr-only">Formulario de contacto</legend>
            <div className={styles.row}>
              <Input
                label="Nombre"
                name="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name ? errors.name : ''}
                required
              />
              <Input
                label="Email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email ? errors.email : ''}
                required
              />
            </div>
            <Input
              label="Asunto"
              name="subject"
              value={values.subject}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.subject ? errors.subject : ''}
              required
            />
            <Input
              label="Mensaje"
              name="message"
              textarea
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.message ? errors.message : ''}
              required
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
            </Button>
          </fieldset>
        </form>
      </Container>
    </section>
  );
}
