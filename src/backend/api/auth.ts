import { supabase } from '@/lib/supabase';

export const authAPI = {
  // Login con email y contraseña
  login: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  // Registro de usuario
  register: async (userData: {
    email: string;
    password: string;
    nombres: string;
    apellidos: string;
    departamento: string;
    dni?: string;
    telefono?: string;
  }) => {
    const { data, error } = await supabase.auth.signUp({
      email: userData.email,
      password: userData.password,
      options: {
        data: {
          nombres: userData.nombres,
          apellidos: userData.apellidos,
          departamento: userData.departamento,
          dni: userData.dni,
          telefono: userData.telefono,
        },
      },
    });
    if (error) throw error;
    return data;
  },

  // Logout
  logout: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  // Recuperación de contraseña
  forgotPassword: async (email: string) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) throw error;
    return data;
  },

  // Obtener usuario actual
  getCurrentUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  },

  // Escuchar cambios de autenticación
  onAuthStateChange: (callback: (user: any) => void) => {
    return supabase.auth.onAuthStateChange((event, session) => {
      callback(session?.user);
    });
  },

  // Actualizar perfil
  updateProfile: async (userId: string, updates: any) => {
    const { data, error } = await supabase
      .from('usuarios')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};
