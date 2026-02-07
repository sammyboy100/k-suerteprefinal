// Validadores para formularios

/**
 * Valida email
 */
export const isValidEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Valida DNI peruano (8 dígitos)
 */
export const isValidDNI = (dni: string): boolean => {
  const cleaned = dni.replace(/\D/g, '');
  return cleaned.length === 8;
};

/**
 * Valida celular peruano (9 dígitos, empieza con 9)
 */
export const isValidPhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length === 9 && cleaned.startsWith('9');
};

/**
 * Valida contraseña segura
 * - Mínimo 8 caracteres
 * - Al menos una mayúscula
 * - Al menos una minúscula
 * - Al menos un número
 */
export const isValidPassword = (password: string): boolean => {
  if (password.length < 8) return false;
  if (!/[A-Z]/.test(password)) return false;
  if (!/[a-z]/.test(password)) return false;
  if (!/[0-9]/.test(password)) return false;
  return true;
};

/**
 * Verifica fortaleza de contraseña
 */
export const getPasswordStrength = (password: string): 'weak' | 'medium' | 'strong' => {
  let score = 0;
  
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  
  if (score <= 2) return 'weak';
  if (score <= 4) return 'medium';
  return 'strong';
};

/**
 * Valida RUC peruano (11 dígitos)
 */
export const isValidRUC = (ruc: string): boolean => {
  const cleaned = ruc.replace(/\D/g, '');
  return cleaned.length === 11 && (cleaned.startsWith('10') || cleaned.startsWith('20'));
};

/**
 * Valida código postal peruano
 */
export const isValidPostalCode = (code: string): boolean => {
  const cleaned = code.replace(/\D/g, '');
  return cleaned.length === 5;
};

/**
 * Obtiene errores de validación de un formulario de registro
 */
export interface RegistrationErrors {
  email?: string;
  dni?: string;
  telefono?: string;
  password?: string;
  confirmPassword?: string;
}

export const validateRegistration = (data: {
  email: string;
  dni: string;
  telefono: string;
  password: string;
  confirmPassword: string;
}): RegistrationErrors => {
  const errors: RegistrationErrors = {};
  
  if (!isValidEmail(data.email)) {
    errors.email = 'Ingresa un email válido';
  }
  
  if (!isValidDNI(data.dni)) {
    errors.dni = 'El DNI debe tener 8 dígitos';
  }
  
  if (!isValidPhone(data.telefono)) {
    errors.telefono = 'Ingresa un celular válido (9 dígitos)';
  }
  
  if (!isValidPassword(data.password)) {
    errors.password = 'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número';
  }
  
  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Las contraseñas no coinciden';
  }
  
  return errors;
};
