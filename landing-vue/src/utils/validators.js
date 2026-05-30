export const isRequired = (value) => {
  const valid = value !== null && value !== undefined && String(value).trim().length > 0;
  return { valid, message: valid ? '' : 'Este campo es obligatorio' };
};

export const isEmail = (value) => {
  if (!value) return { valid: false, message: 'El correo es obligatorio' };
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const valid = regex.test(String(value).trim());
  return { valid, message: valid ? '' : 'Ingresa un correo electronico valido' };
};

export const minLength = (value, min) => {
  const valid = String(value).trim().length >= min;
  return { valid, message: valid ? '' : `Minimo ${min} caracteres` };
};

export const maxLength = (value, max) => {
  const valid = String(value).trim().length <= max;
  return { valid, message: valid ? '' : `Maximo ${max} caracteres` };
};

export const isPhone = (value) => {
  if (!value) return { valid: false, message: 'El telefono es obligatorio' };
  const regex = /^[+]?[\d\s()-]{7,15}$/;
  const valid = regex.test(String(value).trim());
  return { valid, message: valid ? '' : 'Ingresa un numero de telefono valido' };
};

export const matchesPattern = (value, pattern, message) => {
  const valid = pattern.test(String(value).trim());
  return { valid, message: valid ? '' : message };
};
