-- Crear tabla de usuarios (extiende auth.users)
CREATE TABLE IF NOT EXISTS usuarios (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  nombres TEXT NOT NULL,
  apellidos TEXT NOT NULL,
  dni TEXT,
  telefono TEXT,
  departamento TEXT,
  ciudad TEXT,
  direccion TEXT,
  tipo_membresia TEXT DEFAULT 'free' CHECK (tipo_membresia IN ('free', 'stan', 'super_fan', 'ultimate')),
  avatar_url TEXT,
  verificado BOOLEAN DEFAULT FALSE,
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Crear tabla de productos
CREATE TABLE IF NOT EXISTS productos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10, 2) NOT NULL,
  precio_oferta DECIMAL(10, 2),
  categoria TEXT NOT NULL CHECK (categoria IN ('albums', 'lightsticks', 'photocards', 'ropa', 'accesorios', 'posters', 'otros')),
  stock INTEGER DEFAULT 0,
  artista TEXT,
  imagenes TEXT[] DEFAULT ARRAY[]::TEXT[],
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  destacado BOOLEAN DEFAULT FALSE,
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Crear tabla de pedidos
CREATE TABLE IF NOT EXISTS pedidos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  items JSONB NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  descuento DECIMAL(10, 2) DEFAULT 0,
  envio DECIMAL(10, 2) DEFAULT 0,
  total DECIMAL(10, 2) NOT NULL,
  estado TEXT DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'pagado', 'enviado', 'entregado', 'cancelado')),
  direccion_envio JSONB NOT NULL,
  metodo_pago TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Crear tabla de sorteos
CREATE TABLE IF NOT EXISTS sorteos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo TEXT NOT NULL,
  descripcion TEXT,
  imagen_url TEXT,
  fecha_inicio TIMESTAMP NOT NULL,
  fecha_fin TIMESTAMP NOT NULL,
  fecha_sorteo TIMESTAMP,
  estado TEXT DEFAULT 'proximo' CHECK (estado IN ('proximo', 'activo', 'finalizado', 'cancelado')),
  premio JSONB NOT NULL,
  requisitos JSONB DEFAULT '[]'::JSONB,
  participantes_count INTEGER DEFAULT 0,
  ganador_id UUID REFERENCES usuarios(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Crear tabla de participaciones en sorteos
CREATE TABLE IF NOT EXISTS participaciones_sorteo (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sorteo_id UUID NOT NULL REFERENCES sorteos(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  fecha_participacion TIMESTAMP DEFAULT NOW(),
  entradas INTEGER DEFAULT 1,
  cumple_requisitos BOOLEAN DEFAULT TRUE,
  UNIQUE(sorteo_id, user_id)
);

-- Crear tabla de ganadores
CREATE TABLE IF NOT EXISTS ganadores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  sorteo_id UUID NOT NULL REFERENCES sorteos(id) ON DELETE CASCADE,
  premio TEXT,
  fecha_sorteo TIMESTAMP,
  testimonio TEXT,
  foto_url TEXT,
  publicado BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Crear tabla de eventos
CREATE TABLE IF NOT EXISTS eventos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo TEXT NOT NULL,
  descripcion TEXT,
  imagen_url TEXT,
  fecha DATE NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME,
  lugar TEXT,
  direccion TEXT,
  ciudad TEXT,
  capacidad INTEGER,
  precio DECIMAL(10, 2),
  tipo TEXT DEFAULT 'concierto' CHECK (tipo IN ('concierto', 'fansign', 'proyeccion', 'fiesta', 'otro')),
  artistas TEXT[] DEFAULT ARRAY[]::TEXT[],
  estado TEXT DEFAULT 'proximo' CHECK (estado IN ('proximo', 'en_vivo', 'finalizado', 'cancelado')),
  asistentes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Crear tabla de asistencias a eventos
CREATE TABLE IF NOT EXISTS asistencias_evento (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  evento_id UUID NOT NULL REFERENCES eventos(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  tipo_entrada TEXT,
  precio_pagado DECIMAL(10, 2),
  codigo_entrada TEXT UNIQUE NOT NULL,
  checked_in BOOLEAN DEFAULT FALSE,
  fecha_checkin TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Crear tabla de noticias
CREATE TABLE IF NOT EXISTS noticias (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo TEXT NOT NULL,
  subtitulo TEXT,
  contenido TEXT NOT NULL,
  imagen_principal TEXT,
  imagenes_adicionales TEXT[] DEFAULT ARRAY[]::TEXT[],
  categoria TEXT NOT NULL CHECK (categoria IN ('musica', 'eventos', 'k-drama', 'cultura', 'moda', 'comebacks', 'exclusiva')),
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  autor_id UUID REFERENCES usuarios(id),
  autor_nombre TEXT,
  fecha_publicacion TIMESTAMP NOT NULL,
  tiempo_lectura INTEGER,
  destacada BOOLEAN DEFAULT FALSE,
  trending BOOLEAN DEFAULT FALSE,
  likes_count INTEGER DEFAULT 0,
  comentarios_count INTEGER DEFAULT 0,
  estado TEXT DEFAULT 'publicada' CHECK (estado IN ('borrador', 'publicada', 'archivada')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Crear tabla de comentarios en noticias
CREATE TABLE IF NOT EXISTS comentarios_noticia (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  noticia_id UUID NOT NULL REFERENCES noticias(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  contenido TEXT NOT NULL,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Crear tabla de likes en noticias
CREATE TABLE IF NOT EXISTS likes_noticias (
  noticia_id UUID NOT NULL REFERENCES noticias(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (noticia_id, user_id)
);

-- Crear tabla de planes de membresía
CREATE TABLE IF NOT EXISTS planes_membresia (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  slug TEXT UNIQUE CHECK (slug IN ('free', 'stan', 'super_fan', 'ultimate')),
  precio_mensual DECIMAL(10, 2),
  precio_anual DECIMAL(10, 2),
  beneficios TEXT[] DEFAULT ARRAY[]::TEXT[],
  color TEXT,
  destacado BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Crear índices para mejorar rendimiento
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_usuarios_activo ON usuarios(activo);
CREATE INDEX idx_productos_categoria ON productos(categoria);
CREATE INDEX idx_productos_activo ON productos(activo);
CREATE INDEX idx_pedidos_user_id ON pedidos(user_id);
CREATE INDEX idx_pedidos_estado ON pedidos(estado);
CREATE INDEX idx_sorteos_estado ON sorteos(estado);
CREATE INDEX idx_sorteos_fecha_fin ON sorteos(fecha_fin);
CREATE INDEX idx_participaciones_user ON participaciones_sorteo(user_id);
CREATE INDEX idx_eventos_estado ON eventos(estado);
CREATE INDEX idx_eventos_fecha ON eventos(fecha);
CREATE INDEX idx_asistencias_user ON asistencias_evento(user_id);
CREATE INDEX idx_noticias_estado ON noticias(estado);
CREATE INDEX idx_noticias_categoria ON noticias(categoria);
CREATE INDEX idx_noticias_fecha ON noticias(fecha_publicacion);
CREATE INDEX idx_comentarios_noticia ON comentarios_noticia(noticia_id);

-- Habilitar RLS (Row Level Security)
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedidos ENABLE ROW LEVEL SECURITY;
ALTER TABLE participaciones_sorteo ENABLE ROW LEVEL SECURITY;
ALTER TABLE asistencias_evento ENABLE ROW LEVEL SECURITY;
ALTER TABLE comentarios_noticia ENABLE ROW LEVEL SECURITY;

-- Políticas de RLS para usuarios
CREATE POLICY "Usuarios pueden ver su propio perfil" ON usuarios
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Usuarios pueden actualizar su propio perfil" ON usuarios
  FOR UPDATE USING (auth.uid() = id);

-- Políticas para ver productos públicos
CREATE POLICY "Todos pueden ver productos activos" ON productos
  FOR SELECT USING (activo = true);

-- Políticas para pedidos
CREATE POLICY "Usuarios pueden ver sus pedidos" ON pedidos
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Usuarios pueden crear pedidos" ON pedidos
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Políticas para sorteos
CREATE POLICY "Todos pueden ver sorteos activos" ON sorteos
  FOR SELECT USING (estado IN ('activo', 'proximo'));

-- Políticas para participaciones
CREATE POLICY "Usuarios pueden ver sus participaciones" ON participaciones_sorteo
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Usuarios pueden participar en sorteos" ON participaciones_sorteo
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Políticas para eventos
CREATE POLICY "Todos pueden ver eventos" ON eventos
  FOR SELECT USING (true);

-- Políticas para asistencias
CREATE POLICY "Usuarios pueden ver sus registros" ON asistencias_evento
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Usuarios pueden registrarse a eventos" ON asistencias_evento
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Políticas para noticias
CREATE POLICY "Todos pueden ver noticias publicadas" ON noticias
  FOR SELECT USING (estado = 'publicada');

-- Políticas para comentarios
CREATE POLICY "Todos pueden ver comentarios" ON comentarios_noticia
  FOR SELECT USING (true);

CREATE POLICY "Usuarios pueden crear comentarios" ON comentarios_noticia
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Usuarios pueden eliminar sus comentarios" ON comentarios_noticia
  FOR DELETE USING (auth.uid() = user_id);
