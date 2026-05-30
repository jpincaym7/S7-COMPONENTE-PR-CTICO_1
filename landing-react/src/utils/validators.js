

export const isRequired = (value) => {
  const valid = value !== null && value !== undefined && String(value).trim().length > 0;
  return { valid, message: valid ? '' : 'Este campo es obligatorio' };
};

export const isEmail = (value) => {
  if (!value) return { valid: false, message: 'El correo es obligatorio' };
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const valid = regex.test(String(value).trim());
  return { valid, message: valid ? '' : 'Ingresa un correo electrónico válido' };
};

export const minLength = (value, min) => {
  const valid = String(value).trim().length >= min;
  return { valid, message: valid ? '' : `Mínimo ${min} caracteres` };
};

export const maxLength = (value, max) => {
  const valid = String(value).trim().length <= max;
  return { valid, message: valid ? '' : `Máximo ${max} caracteres` };
};
