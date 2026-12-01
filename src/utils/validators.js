// src/utils/validators.js
export const validatePhone = (phone) => {
  // Formato Cuba: 8 dígitos, empieza con 5 (móviles)
  const regex = /^5\d{7}$/;
  return regex.test(phone);
}

export const validateCI = (ci) => {
  // Formato Cuba: 11 dígitos (AAMMDD + 5 dígitos)
  const regex = /^\d{11}$/;
  return regex.test(ci);
}

export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}