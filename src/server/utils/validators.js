// src/utils/validators.js

// Validar email
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validar teléfono peruano
export const validatePhone = (phone) => {
  // Formato: 9 dígitos (celular peruano)
  const phoneRegex = /^9\d{8}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

// Validar nombre completo
export const validateName = (name) => {
  return name && name.trim().length >= 3;
};

// Validar dirección
export const validateAddress = (address) => {
  return address && address.trim().length >= 10;
};

// Validar formulario de checkout completo
export const validateCheckoutForm = (formData) => {
  const errors = {};

  if (!validateName(formData.customerName)) {
    errors.customerName = 'El nombre debe tener al menos 3 caracteres';
  }

  if (!validateEmail(formData.customerEmail)) {
    errors.customerEmail = 'Email inválido';
  }

  if (!validatePhone(formData.customerPhone)) {
    errors.customerPhone = 'Teléfono inválido. Debe ser un número celular de 9 dígitos';
  }

  if (!validateAddress(formData.customerAddress)) {
    errors.customerAddress = 'La dirección debe tener al menos 10 caracteres';
  }

  if (!formData.customerDistrict || formData.customerDistrict.trim().length < 3) {
    errors.customerDistrict = 'Distrito requerido';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Formatear número de teléfono
export const formatPhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 9) {
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
  }
  return phone;
};

// Validar tarjeta de crédito (Luhn algorithm)
export const validateCreditCard = (cardNumber) => {
  const cleaned = cardNumber.replace(/\s/g, '');
  
  if (!/^\d{13,19}$/.test(cleaned)) {
    return false;
  }

  let sum = 0;
  let isEven = false;

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i]);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
};

// Validar CVV
export const validateCVV = (cvv) => {
  return /^\d{3,4}$/.test(cvv);
};

// Validar fecha de expiración (MM/YY)
export const validateExpiryDate = (expiry) => {
  const regex = /^(0[1-9]|1[0-2])\/\d{2}$/;
  if (!regex.test(expiry)) {
    return false;
  }

  const [month, year] = expiry.split('/');
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear() % 100;
  const currentMonth = currentDate.getMonth() + 1;

  const expiryYear = parseInt(year);
  const expiryMonth = parseInt(month);

  if (expiryYear < currentYear) {
    return false;
  }

  if (expiryYear === currentYear && expiryMonth < currentMonth) {
    return false;
  }

  return true;
};

export default {
  validateEmail,
  validatePhone,
  validateName,
  validateAddress,
  validateCheckoutForm,
  formatPhone,
  validateCreditCard,
  validateCVV,
  validateExpiryDate
};