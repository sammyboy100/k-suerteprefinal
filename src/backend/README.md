# Backend - K-Suerte

Esta carpeta está reservada para la lógica del backend.

## Estructura sugerida

```
backend/
├── api/              # Endpoints de la API
│   ├── auth/         # Autenticación y autorización
│   ├── users/        # Gestión de usuarios
│   ├── sorteos/      # Lógica de sorteos
│   ├── tienda/       # Productos y pedidos
│   ├── eventos/      # Gestión de eventos
│   └── noticias/     # CRUD de noticias
├── services/         # Servicios de negocio
│   ├── email/        # Envío de correos
│   ├── payments/     # Procesamiento de pagos
│   └── notifications/ # Notificaciones push/SMS
├── utils/            # Utilidades compartidas
│   ├── validators/   # Validaciones
│   └── helpers/      # Funciones auxiliares
├── types/            # Tipos TypeScript para backend
└── config/           # Configuraciones
```

## Funcionalidades pendientes

### Autenticación
- [ ] Login con email/contraseña
- [ ] Registro de usuarios
- [ ] Recuperación de contraseña
- [ ] Verificación de email
- [ ] OAuth (Google, Facebook)

### Usuarios
- [ ] CRUD de perfil
- [ ] Gestión de membresías
- [ ] Historial de participaciones

### Sorteos
- [ ] Crear/editar sorteos
- [ ] Registro de participantes
- [ ] Selección aleatoria de ganadores
- [ ] Notificación a ganadores

### Tienda
- [ ] Catálogo de productos
- [ ] Carrito de compras
- [ ] Procesamiento de pagos
- [ ] Historial de pedidos
- [ ] Gestión de inventario

### Eventos
- [ ] CRUD de eventos
- [ ] Registro de asistentes
- [ ] Entradas/boletos
- [ ] Check-in

### Noticias
- [ ] CRUD de artículos
- [ ] Categorías y etiquetas
- [ ] Comentarios
- [ ] Likes y shares

### Administración
- [ ] Dashboard con métricas
- [ ] Gestión de contenido
- [ ] Reportes

## Notas de implementación

Cuando implementes el backend, considera usar:
- **Lovable Cloud** para base de datos y autenticación
- **Edge Functions** para lógica serverless
- **Supabase Storage** para archivos e imágenes
