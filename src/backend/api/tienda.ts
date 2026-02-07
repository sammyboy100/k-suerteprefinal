import { supabase } from '@/lib/supabase';

export const tiendaAPI = {
  // Obtener todos los productos
  getProducts: async (filters?: {
    categoria?: string;
    search?: string;
    destacado?: boolean;
    limit?: number;
  }) => {
    let query = supabase
      .from('productos')
      .select('*')
      .eq('activo', true);

    if (filters?.categoria) {
      query = query.eq('categoria', filters.categoria);
    }

    if (filters?.search) {
      query = query.ilike('nombre', `%${filters.search}%`);
    }

    if (filters?.destacado) {
      query = query.eq('destacado', true);
    }

    const limit = filters?.limit || 50;
    query = query.limit(limit).order('created_at', { ascending: false });

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  // Obtener producto por ID
  getProductById: async (id: string) => {
    const { data, error } = await supabase
      .from('productos')
      .select('*')
      .eq('id', id)
      .eq('activo', true)
      .single();
    if (error) throw error;
    return data;
  },

  // Obtener categorías disponibles
  getCategories: async () => {
    const { data, error } = await supabase
      .from('productos')
      .select('categoria', { count: 'exact' })
      .eq('activo', true)
      .distinct();
    if (error) throw error;
    return data;
  },

  // Crear pedido
  createOrder: async (orderData: {
    user_id: string;
    items: Array<{ producto_id: string; cantidad: number; precio_unitario: number }>;
    subtotal: number;
    descuento?: number;
    envio?: number;
    total: number;
    direccion_envio: any;
    metodo_pago?: string;
  }) => {
    const { data, error } = await supabase
      .from('pedidos')
      .insert([{
        user_id: orderData.user_id,
        items: orderData.items,
        subtotal: orderData.subtotal,
        descuento: orderData.descuento || 0,
        envio: orderData.envio || 0,
        total: orderData.total,
        direccion_envio: orderData.direccion_envio,
        metodo_pago: orderData.metodo_pago,
        estado: 'pendiente',
      }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Obtener pedidos del usuario
  getUserOrders: async (userId: string) => {
    const { data, error } = await supabase
      .from('pedidos')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  // Obtener detalle del pedido
  getOrderById: async (orderId: string) => {
    const { data, error } = await supabase
      .from('pedidos')
      .select('*')
      .eq('id', orderId)
      .single();
    if (error) throw error;
    return data;
  },

  // Actualizar estado del pedido
  updateOrderStatus: async (orderId: string, status: string) => {
    const { data, error } = await supabase
      .from('pedidos')
      .update({ estado: status, updated_at: new Date().toISOString() })
      .eq('id', orderId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};
