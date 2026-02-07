import { supabase } from '@/lib/supabase';

export const noticiasAPI = {
  // Obtener noticias con filtros y paginación
  getAll: async (filters?: {
    category?: string;
    page?: number;
    limit?: number;
    search?: string;
    destacada?: boolean;
  }) => {
    let query = supabase
      .from('noticias')
      .select('*')
      .eq('estado', 'publicada');

    if (filters?.category) {
      query = query.eq('categoria', filters.category);
    }

    if (filters?.search) {
      query = query.ilike('titulo', `%${filters.search}%`);
    }

    if (filters?.destacada) {
      query = query.eq('destacada', true);
    }

    query = query.order('fecha_publicacion', { ascending: false });

    const pageSize = filters?.limit || 10;
    const page = filters?.page || 0;
    query = query.range(page * pageSize, (page + 1) * pageSize - 1);

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  // Obtener noticias destacadas
  getFeatured: async (limit: number = 3) => {
    const { data, error } = await supabase
      .from('noticias')
      .select('*')
      .eq('estado', 'publicada')
      .eq('destacada', true)
      .order('fecha_publicacion', { ascending: false })
      .limit(limit);
    if (error) throw error;
    return data;
  },

  // Obtener trending
  getTrending: async (limit: number = 5) => {
    const { data, error } = await supabase
      .from('noticias')
      .select('*')
      .eq('estado', 'publicada')
      .eq('trending', true)
      .order('likes_count', { ascending: false })
      .limit(limit);
    if (error) throw error;
    return data;
  },

  // Obtener noticia por ID con comentarios
  getById: async (id: string) => {
    const { data, error } = await supabase
      .from('noticias')
      .select('*')
      .eq('id', id)
      .eq('estado', 'publicada')
      .single();
    if (error) throw error;
    return data;
  },

  // Obtener comentarios de una noticia
  getComments: async (articleId: string) => {
    const { data, error } = await supabase
      .from('comentarios_noticia')
      .select('*, usuario:user_id(*)')
      .eq('noticia_id', articleId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  // Dar like a un artículo
  likeArticle: async (articleId: string, userId: string) => {
    // Verificar si ya tiene like
    const { data: existing } = await supabase
      .from('likes_noticias')
      .select('noticia_id')
      .eq('noticia_id', articleId)
      .eq('user_id', userId)
      .single();

    if (existing) {
      // Si ya existe, eliminar el like
      const { error } = await supabase
        .from('likes_noticias')
        .delete()
        .eq('noticia_id', articleId)
        .eq('user_id', userId);
      if (error) throw error;
      return { liked: false };
    }

    // Si no existe, crear el like
    const { error } = await supabase
      .from('likes_noticias')
      .insert([{
        noticia_id: articleId,
        user_id: userId,
      }]);
    if (error) throw error;
    return { liked: true };
  },

  // Agregar comentario
  addComment: async (articleId: string, userId: string, content: string) => {
    const { data, error } = await supabase
      .from('comentarios_noticia')
      .insert([{
        noticia_id: articleId,
        user_id: userId,
        contenido: content,
      }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Eliminar comentario
  deleteComment: async (commentId: string, userId: string) => {
    const { error } = await supabase
      .from('comentarios_noticia')
      .delete()
      .eq('id', commentId)
      .eq('user_id', userId);
    if (error) throw error;
  },

  // Obtener categorías disponibles
  getCategories: async () => {
    const { data, error } = await supabase
      .from('noticias')
      .select('categoria', { count: 'exact' })
      .eq('estado', 'publicada')
      .distinct();
    if (error) throw error;
    return data;
  },
};
