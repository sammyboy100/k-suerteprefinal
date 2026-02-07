import { supabase } from '@/lib/supabase';

export const sorteosAPI = {
  // Obtener sorteos activos
  getActive: async () => {
    const { data, error } = await supabase
      .from('sorteos')
      .select('*')
      .eq('estado', 'activo')
      .order('fecha_fin', { ascending: true });
    if (error) throw error;
    return data;
  },

  // Obtener todos los sorteos
  getAll: async () => {
    const { data, error } = await supabase
      .from('sorteos')
      .select('*')
      .order('fecha_inicio', { ascending: false });
    if (error) throw error;
    return data;
  },

  // Obtener sorteo por ID
  getById: async (id: string) => {
    const { data, error } = await supabase
      .from('sorteos')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  // Participar en sorteo
  participate: async (sorteoId: string, userId: string) => {
    // Verificar si ya participa
    const { data: existing } = await supabase
      .from('participaciones_sorteo')
      .select('id')
      .eq('sorteo_id', sorteoId)
      .eq('user_id', userId)
      .single();

    if (existing) {
      // Incrementar entradas
      const { data, error } = await supabase
        .from('participaciones_sorteo')
        .update({ entradas: existing.entradas + 1 })
        .eq('sorteo_id', sorteoId)
        .eq('user_id', userId)
        .select()
        .single();
      if (error) throw error;
      return data;
    }

    // Crear nueva participación
    const { data, error } = await supabase
      .from('participaciones_sorteo')
      .insert([{
        sorteo_id: sorteoId,
        user_id: userId,
        fecha_participacion: new Date().toISOString(),
        entradas: 1,
      }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Obtener ganadores
  getWinners: async (sorteoId: string) => {
    const { data, error } = await supabase
      .from('ganadores')
      .select('*, usuario:user_id(*)')
      .eq('sorteo_id', sorteoId)
      .eq('publicado', true);
    if (error) throw error;
    return data;
  },

  // Obtener participaciones del usuario
  getUserParticipations: async (userId: string) => {
    const { data, error } = await supabase
      .from('participaciones_sorteo')
      .select('*, sorteo:sorteo_id(*)')
      .eq('user_id', userId);
    if (error) throw error;
    return data;
  },
};
