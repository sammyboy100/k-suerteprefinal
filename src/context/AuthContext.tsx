import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface User {
  id: string;
  email: string;
  nombres?: string;
  apellidos?: string;
  departamento?: string;
  avatar_url?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string, userData: any) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay usuario autenticado al cargar
    const checkAuth = async () => {
      try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (authUser) {
          // Obtener datos adicionales del usuario
          const { data: userData } = await supabase
            .from('usuarios')
            .select('*')
            .eq('id', authUser.id)
            .single();

          setUser(userData || {
            id: authUser.id,
            email: authUser.email!,
          });
        }
      } catch (error) {
        console.error('Error checking auth:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();

    // Escuchar cambios de autenticación
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          const { data: userData } = await supabase
            .from('usuarios')
            .select('*')
            .eq('id', session.user.id)
            .single();

          setUser(userData || {
            id: session.user.id,
            email: session.user.email!,
          });
        } else {
          setUser(null);
        }
      }
    );

    return () => subscription?.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, userData: any) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        // Crear registro en tabla usuarios
        const { error: insertError } = await supabase
          .from('usuarios')
          .insert([
            {
              id: data.user.id,
              email,
              nombres: userData.nombres,
              apellidos: userData.apellidos,
              dni: userData.dni,
              telefono: userData.celular,
              departamento: userData.departamento,
              ciudad: userData.ciudad,
              direccion: userData.direccion,
              activo: true,
            },
          ]);

        if (insertError) throw insertError;

        setUser({
          id: data.user.id,
          email,
          nombres: userData.nombres,
          apellidos: userData.apellidos,
          departamento: userData.departamento,
        });
      }
    } catch (error) {
      throw error;
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        const { data: userData } = await supabase
          .from('usuarios')
          .select('*')
          .eq('id', data.user.id)
          .single();

        setUser(userData || {
          id: data.user.id,
          email: data.user.email!,
        });
      }
    } catch (error) {
      throw error;
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
    } catch (error) {
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
}
