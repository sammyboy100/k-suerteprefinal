import { useState, useCallback } from 'react';
import { checkRateLimit, cleanUserInput, detectInjectionPatterns } from '@/frontend/utils/security';
import { useToast } from '@/hooks/use-toast';

interface UseSecureFormOptions {
  rateLimitAction?: string;
  maxAttempts?: number;
  windowMs?: number;
}

interface SecureFormState {
  isSubmitting: boolean;
  isRateLimited: boolean;
  attemptCount: number;
}

/**
 * Hook para manejar formularios con seguridad incorporada
 * Incluye rate limiting, sanitización y validación
 */
export const useSecureForm = (options: UseSecureFormOptions = {}) => {
  const { toast } = useToast();
  const [state, setState] = useState<SecureFormState>({
    isSubmitting: false,
    isRateLimited: false,
    attemptCount: 0,
  });

  const {
    rateLimitAction = 'form_submit',
    maxAttempts = 5,
    windowMs = 60000,
  } = options;

  /**
   * Valida y sanitiza todos los campos de un formulario
   */
  const sanitizeFormData = useCallback(<T extends Record<string, unknown>>(
    data: T,
    maxLengths?: Partial<Record<keyof T, number>>
  ): T => {
    const sanitized = { ...data };

    Object.entries(sanitized).forEach(([key, value]) => {
      if (typeof value === 'string') {
        const maxLen = maxLengths?.[key as keyof T] ?? 1000;
        (sanitized as Record<string, unknown>)[key] = cleanUserInput(value, maxLen as number);
      }
    });

    return sanitized;
  }, []);

  /**
   * Verifica si algún campo contiene patrones peligrosos
   */
  const checkForInjection = useCallback((data: Record<string, unknown>): boolean => {
    for (const value of Object.values(data)) {
      if (typeof value === 'string' && detectInjectionPatterns(value)) {
        toast({
          title: 'Entrada inválida',
          description: 'Por favor, revisa los datos ingresados.',
          variant: 'destructive',
        });
        return true;
      }
    }
    return false;
  }, [toast]);

  /**
   * Wrapper seguro para submit de formularios
   */
  const secureSubmit = useCallback(async <T>(
    submitFn: () => Promise<T>
  ): Promise<T | null> => {
    // Verificar rate limit
    if (!checkRateLimit(rateLimitAction, maxAttempts, windowMs)) {
      setState(prev => ({ ...prev, isRateLimited: true }));
      toast({
        title: 'Demasiados intentos',
        description: `Por favor, espera antes de intentar de nuevo.`,
        variant: 'destructive',
      });
      return null;
    }

    setState(prev => ({
      ...prev,
      isSubmitting: true,
      attemptCount: prev.attemptCount + 1,
    }));

    try {
      const result = await submitFn();
      setState(prev => ({ ...prev, isSubmitting: false }));
      return result;
    } catch (error) {
      setState(prev => ({ ...prev, isSubmitting: false }));
      throw error;
    }
  }, [rateLimitAction, maxAttempts, windowMs, toast]);

  /**
   * Reset del estado del formulario
   */
  const resetForm = useCallback(() => {
    setState({
      isSubmitting: false,
      isRateLimited: false,
      attemptCount: 0,
    });
  }, []);

  return {
    ...state,
    sanitizeFormData,
    checkForInjection,
    secureSubmit,
    resetForm,
  };
};
