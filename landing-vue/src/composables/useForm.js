import { reactive, ref, computed } from 'vue';

export function useForm(initialValues, validationRules = {}) {
  const values = reactive({ ...initialValues });
  const errors = reactive({});
  const touched = reactive({});
  const isSubmitting = ref(false);
  const isSubmitted = ref(false);

  for (const key in initialValues) {
    errors[key] = '';
    touched[key] = false;
  }

  const validateField = (name, value) => {
    const rules = validationRules[name];
    if (!rules) return '';
    for (const rule of rules) {
      const result = rule(value);
      if (!result.valid) return result.message;
    }
    return '';
  };

  const validateAll = () => {
    let valid = true;
    for (const name of Object.keys(validationRules)) {
      const error = validateField(name, values[name]);
      errors[name] = error;
      if (error) {
        valid = false;
      }
    }
    return valid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    values[name] = value;
    if (touched[name]) {
      errors[name] = validateField(name, value);
    }
  };

  const handleBlur = (fieldName) => {
    if (typeof fieldName === 'string') {
      touched[fieldName] = true;
      errors[fieldName] = validateField(fieldName, values[fieldName]);
      return;
    }
    const { name, value } = fieldName.target;
    touched[name] = true;
    errors[name] = validateField(name, value);
  };

  const handleSubmit = (onSubmitCallback) => async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    Object.keys(initialValues).forEach((key) => { touched[key] = true; });

    if (!validateAll()) return;

    isSubmitting.value = true;
    try {
      await onSubmitCallback(values);
      isSubmitted.value = true;
    } catch (err) {
      console.error('Form submission error:', err);
    } finally {
      isSubmitting.value = false;
    }
  };

  const resetForm = () => {
    for (const key in initialValues) {
      values[key] = initialValues[key];
      errors[key] = '';
      touched[key] = false;
    }
    isSubmitting.value = false;
    isSubmitted.value = false;
  };

  const isValid = computed(() => {
    return Object.keys(validationRules).every(
      (name) => !validateField(name, values[name])
    );
  });

  return {
    values, errors, touched, isValid, isSubmitting, isSubmitted,
    handleChange, handleBlur, handleSubmit, resetForm,
  };
}
