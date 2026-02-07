import { supabase } from '@/lib/supabase';

export const eventosAPI = {
  // Obtener eventos
  getAll: async (filters?: { month?: number; year?: number; estado?: string }) => {
    let query = supabase
      .from('eventos')
      .select('*');

    if (filters?.estado) {
      query = query.eq('estado', filters.estado);
    } else {
      // Por defecto, mostrar próximos y en vivo
      query = query.in('estado', ['proximo', 'en_vivo']);
    }

    if (filters?.month && filters?.year) {
      const startDate = new Date(filters.year, filters.month - 1, 1);
      const endDate = new Date(filters.year, filters.month, 0);
      query = query
        .gte('fecha', startDate.toISOString().split('T')[0])
        .lte('fecha', endDate.toISOString().split('T')[0]);
    }

    query = query.order('fecha', { ascending: true });
    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  // Obtener evento por ID
  getById: async (id: string) => {
    const { data, error } = await supabase
      .from('eventos')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  // Obtener eventos próximos (limitados)
  getUpcoming: async (limit: number = 5) => {
    const { data, error } = await supabase
      .from('eventos')
      .select('*')
      .in('estado', ['proximo', 'en_vivo'])
      .order('fecha', { ascending: true })
      .limit(limit);
    if (error) throw error;
    return data;
  },

  // Registrarse a evento
  register: async (eventId: string, userId: string, ticketType: string) => {
    // Generar código de entrada único
    const codigo_entrada = `${eventId.slice(0, 8)}-${userId.slice(0, 8)}-${Date.now()}`;

    const { data, error } = await supabase
      .from('asistencias_evento')
      .insert([{
        evento_id: eventId,
        user_id: userId,
        tipo_entrada: ticketType,
        codigo_entrada,
      }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Verificar entrada
  checkIn: async (eventId: string, ticketCode: string) => {
    const { data, error } = await supabase
      .from('asistencias_evento')
      .update({
        checked_in: true,
        fecha_checkin: new Date().toISOString(),
      })
      .eq('evento_id', eventId)
      .eq('codigo_entrada', ticketCode)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Obtener registros del usuario
  getUserRegistrations: async (userId: string) => {
    const { data, error } = await supabase
      .from('asistencias_evento')
      .select('*, evento:evento_id(*)')
      .eq('user_id', userId);
    if (error) throw error;
    return data;
  },

  // Obtener asistentes de un evento
  getEventAttendees: async (eventId: string) => {
    const { data, error } = await supabase
      .from('asistencias_evento')
      .select('*')
      .eq('evento_id', eventId);
    if (error) throw error;
    return data;
  },
};
