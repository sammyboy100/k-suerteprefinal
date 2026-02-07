# Frontend - K-Suerte

Esta carpeta contiene componentes y utilidades reutilizables del frontend.

## Estructura

```
frontend/
├── components/       # Componentes reutilizables
│   ├── common/       # Componentes genéricos (Buttons, Cards, etc.)
│   ├── forms/        # Componentes de formularios
│   ├── layout/       # Layouts (Headers, Footers, Sidebars)
│   └── features/     # Componentes específicos de features
├── hooks/            # Custom hooks
├── utils/            # Utilidades del frontend
├── constants/        # Constantes y configuraciones
└── styles/           # Estilos compartidos
```

## Componentes existentes

### Layout
- `Navbar` - Navegación principal
- `Footer` - Pie de página con contacto y legales

### Secciones del Home
- `HeroSection` - Banner principal con CTA
- `CountdownSection` - Cuenta regresiva del sorteo activo
- `ArtistSpotlight` - Artistas destacados
- `MembershipSection` - Planes de membresía
- `WinnersSection` - Galería de ganadores
- `NewsSection` - Noticias recientes
- `FAQSection` - Preguntas frecuentes
- `FloatingElements` - Elementos decorativos animados

### Tienda
- `ShoppingCart` - Carrito lateral deslizable

### Admin
- `AdminHeader` - Header del panel admin
- `AdminStats` - Estadísticas del dashboard
- `EditableContent` - Componente para edición inline

## Páginas

- `/` - Home (Index)
- `/quienes-somos` - Acerca de
- `/tienda` - Catálogo de productos
- `/eventos` - Calendario de eventos
- `/noticias` - Portal de noticias Hallyu
- `/login` - Inicio de sesión
- `/registro` - Registro de usuarios
- `/dashboard` - Panel del usuario
- `/admin` - Panel de administración

## Guías de estilo

### Colores (ver tailwind.config.ts)
- Primary: Rosa/Magenta K-pop
- Secondary: Fondo oscuro
- Accent: Dorado/Amarillo

### Tipografía
- Títulos: Space Grotesk (font-space)
- Cuerpo: Inter (default)

### Efectos
- Glassmorphism en cards
- Animaciones con Framer Motion
- Elementos flotantes decorativos
