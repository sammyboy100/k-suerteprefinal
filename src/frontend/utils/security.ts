// Utilidades de seguridad para el frontend

/**
 * Sanitiza texto para prevenir XSS
 * Convierte caracteres especiales HTML en entidades
 */
export const sanitizeText = (text: string): string => {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
};

/**
 * Sanitiza una URL para prevenir javascript: y data: URLs maliciosas
 */
export const sanitizeUrl = (url: string): string => {
  const trimmed = url.trim().toLowerCase();
  
  // Solo permitir protocolos seguros
  const allowedProtocols = ['http:', 'https:', 'mailto:', 'tel:'];
  
  try {
    const parsed = new URL(url, window.location.origin);
    if (!allowedProtocols.includes(parsed.protocol)) {
      return '#';
    }
    return url;
  } catch {
    // Si no es una URL válida, verificar si es una ruta relativa
    if (url.startsWith('/') && !url.startsWith('//')) {
      return url;
    }
    return '#';
  }
};

/**
 * Valida y sanitiza parámetros antes de enviarlos a APIs externas
 * Útil para construir URLs de WhatsApp, email, etc.
 */
export const buildSafeExternalUrl = (
  baseUrl: string,
  params: Record<string, string>
): string => {
  const url = new URL(baseUrl);
  
  Object.entries(params).forEach(([key, value]) => {
    // Limitar longitud de parámetros
    const sanitizedValue = value.slice(0, 500);
    url.searchParams.set(key, sanitizedValue);
  });
  
  return url.toString();
};

/**
 * Rate limiter simple para prevenir abuso de formularios
 * Almacena timestamps en memoria (se pierde al refrescar)
 */
const rateLimitStore: Map<string, number[]> = new Map();

export const checkRateLimit = (
  action: string,
  maxAttempts: number = 5,
  windowMs: number = 60000
): boolean => {
  const now = Date.now();
  const timestamps = rateLimitStore.get(action) || [];
  
  // Filtrar timestamps dentro de la ventana
  const recentAttempts = timestamps.filter(t => now - t < windowMs);
  
  if (recentAttempts.length >= maxAttempts) {
    return false; // Rate limited
  }
  
  recentAttempts.push(now);
  rateLimitStore.set(action, recentAttempts);
  return true;
};

/**
 * Genera un token CSRF simple para formularios
 * NOTA: En producción, usar tokens del servidor
 */
export const generateCsrfToken = (): string => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

/**
 * Valida que un input no contenga patrones de inyección comunes
 */
export const detectInjectionPatterns = (input: string): boolean => {
  const dangerousPatterns = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    /javascript:/gi,
    /on\w+\s*=/gi, // onclick=, onerror=, etc.
    /data:/gi,
    /vbscript:/gi,
  ];
  
  return dangerousPatterns.some(pattern => pattern.test(input));
};

/**
 * Limpia y valida entrada de usuario genérica
 */
export const cleanUserInput = (input: string, maxLength: number = 1000): string => {
  if (typeof input !== 'string') return '';
  
  return input
    .trim()
    .slice(0, maxLength)
    .replace(/[<>]/g, ''); // Remover caracteres HTML básicos
};

/**
 * Verifica si una sesión/token ha expirado
 */
export const isTokenExpired = (expirationTime: number): boolean => {
  return Date.now() > expirationTime;
};

/**
 * Obtiene headers seguros para fetch requests
 */
export const getSecureHeaders = (authToken?: string): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest', // Protección CSRF básica
  };
  
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }
  
  return headers;
};

/**
 * Valida estructura de respuesta JSON para evitar prototype pollution
 */
export const safeJsonParse = <T>(json: string, defaultValue: T): T => {
  try {
    const parsed = JSON.parse(json);
    
    // Verificar que no sea un ataque de prototype pollution
    if (parsed && typeof parsed === 'object') {
      if ('__proto__' in parsed || 'constructor' in parsed || 'prototype' in parsed) {
        console.warn('Potential prototype pollution detected');
        return defaultValue;
      }
    }
    
    return parsed as T;
  } catch {
    return defaultValue;
  }
};
