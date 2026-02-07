// Tipos para el backend de K-Suerte

// ============================================
// USUARIOS
// ============================================

export interface User {
  id: string;
  email: string;
  nombres: string;
  apellidos: string;
  dni: string;
  telefono: string;
  departamento: string;
  ciudad: string;
  direccion: string;
  fecha_nacimiento?: string;
  genero?: 'masculino' | 'femenino' | 'otro' | 'prefiero_no_decir';
  avatar_url?: string;
  tipo_membresia: 'free' | 'stan' | 'super_fan' | 'ultimate';
  fecha_registro: string;
  ultimo_acceso?: string;
  verificado: boolean;
  activo: boolean;
}

export interface UserProfile extends User {
  artista_favorito?: string;
  red_social_preferida?: string;
  username_social?: string;
  newsletter_suscrito: boolean;
}

// ============================================
// SORTEOS
// ============================================

export interface Sorteo {
  id: string;
  titulo: string;
  descripcion: string;
  imagen_url: string;
  fecha_inicio: string;
  fecha_fin: string;
  fecha_sorteo: string;
  premio: Premio;
  requisitos: RequisitoSorteo[];
  estado: 'proximo' | 'activo' | 'finalizado' | 'cancelado';
  participantes_count: number;
  ganador_id?: string;
  creado_por: string;
  created_at: string;
  updated_at: string;
}

export interface Premio {
  id: string;
  nombre: string;
  descripcion: string;
  imagen_url: string;
  valor_estimado: number;
  cantidad: number;
  categoria: 'viaje' | 'entrada' | 'merchandise' | 'experiencia' | 'otro';
}

export interface RequisitoSorteo {
  tipo: 'membresia' | 'compra' | 'seguir_red' | 'compartir' | 'otro';
  descripcion: string;
  obligatorio: boolean;
}

export interface ParticipacionSorteo {
  id: string;
  user_id: string;
  sorteo_id: string;
  fecha_participacion: string;
  cumple_requisitos: boolean;
  entradas: number; // Cantidad de participaciones
}

// ============================================
// TIENDA
// ============================================

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  precio_oferta?: number;
  imagenes: string[];
  categoria: CategoriaProducto;
  stock: number;
  artista?: string;
  tags: string[];
  destacado: boolean;
  activo: boolean;
  created_at: string;
}

export type CategoriaProducto = 
  | 'albums'
  | 'lightsticks'
  | 'photocards'
  | 'ropa'
  | 'accesorios'
  | 'posters'
  | 'otros';

export interface CartItem {
  producto_id: string;
  cantidad: number;
  precio_unitario: number;
}

export interface Pedido {
  id: string;
  user_id: string;
  items: CartItem[];
  subtotal: number;
  descuento: number;
  envio: number;
  total: number;
  estado: 'pendiente' | 'pagado' | 'enviado' | 'entregado' | 'cancelado';
  direccion_envio: DireccionEnvio;
  metodo_pago: string;
  created_at: string;
  updated_at: string;
}

export interface DireccionEnvio {
  nombres: string;
  apellidos: string;
  telefono: string;
  departamento: string;
  ciudad: string;
  direccion: string;
  referencia?: string;
  codigo_postal?: string;
}

// ============================================
// EVENTOS
// ============================================

export interface Evento {
  id: string;
  titulo: string;
  descripcion: string;
  imagen_url: string;
  fecha: string;
  hora_inicio: string;
  hora_fin?: string;
  lugar: string;
  direccion: string;
  ciudad: string;
  capacidad: number;
  precio?: number;
  tipo: 'concierto' | 'fansign' | 'proyeccion' | 'fiesta' | 'otro';
  artistas?: string[];
  estado: 'proximo' | 'en_vivo' | 'finalizado' | 'cancelado';
  asistentes_count: number;
  created_at: string;
}

export interface AsistenciaEvento {
  id: string;
  user_id: string;
  evento_id: string;
  tipo_entrada: string;
  precio_pagado: number;
  codigo_entrada: string;
  checked_in: boolean;
  fecha_checkin?: string;
  created_at: string;
}

// ============================================
// NOTICIAS
// ============================================

export interface Noticia {
  id: string;
  titulo: string;
  subtitulo?: string;
  contenido: string;
  imagen_principal: string;
  imagenes_adicionales?: string[];
  categoria: CategoriaNoticia;
  tags: string[];
  autor_id: string;
  autor_nombre: string;
  fecha_publicacion: string;
  tiempo_lectura: number; // en minutos
  destacada: boolean;
  trending: boolean;
  likes_count: number;
  comentarios_count: number;
  compartidos_count: number;
  estado: 'borrador' | 'publicada' | 'archivada';
  created_at: string;
  updated_at: string;
}

export type CategoriaNoticia = 
  | 'musica'
  | 'eventos'
  | 'k-drama'
  | 'cultura'
  | 'moda'
  | 'comebacks'
  | 'exclusiva';

export interface ComentarioNoticia {
  id: string;
  noticia_id: string;
  user_id: string;
  user_nombre: string;
  user_avatar?: string;
  contenido: string;
  likes_count: number;
  created_at: string;
}

// ============================================
// MEMBRESIAS
// ============================================

export interface PlanMembresia {
  id: string;
  nombre: string;
  slug: 'stan' | 'super_fan' | 'ultimate';
  precio_mensual: number;
  precio_anual: number;
  beneficios: string[];
  color: string;
  destacado: boolean;
}

export interface Suscripcion {
  id: string;
  user_id: string;
  plan_id: string;
  tipo: 'mensual' | 'anual';
  fecha_inicio: string;
  fecha_fin: string;
  estado: 'activa' | 'cancelada' | 'expirada';
  auto_renovar: boolean;
  metodo_pago_id?: string;
}

// ============================================
// GANADORES
// ============================================

export interface Ganador {
  id: string;
  user_id: string;
  sorteo_id: string;
  premio: string;
  fecha_sorteo: string;
  testimonio?: string;
  foto_url?: string;
  publicado: boolean;
}

// ============================================
// ADMINISTRACIÓN
// ============================================

export interface AdminStats {
  usuarios_totales: number;
  usuarios_nuevos_mes: number;
  suscripciones_activas: number;
  ingresos_mes: number;
  sorteos_activos: number;
  pedidos_pendientes: number;
  eventos_proximos: number;
}

export interface AuditLog {
  id: string;
  user_id: string;
  accion: string;
  entidad: string;
  entidad_id: string;
  datos_anteriores?: Record<string, unknown>;
  datos_nuevos?: Record<string, unknown>;
  ip?: string;
  created_at: string;
}
