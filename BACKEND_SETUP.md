# 🚀 Guía de Configuración del Backend con Supabase

## ✅ Lo que ya está hecho

1. **Cliente Supabase** → `src/lib/supabase.ts`
2. **APIs Implementadas**:
   - ✅ `auth.ts` → Login, Registro, Logout, Recuperar contraseña
   - ✅ `sorteos.ts` → Sorteos y participaciones
   - ✅ `tienda.ts` → Productos y pedidos
   - ✅ `eventos.ts` → Eventos y registros
   - ✅ `noticias.ts` → Artículos, comentarios, likes

3. **Variables de Entorno** → `.env.local` configurado

---

## 🔧 Pasos para Finalizar

### **Paso 1: Crear Tablas en Supabase**

1. Ve a tu proyecto en **https://app.supabase.com**
2. Abre **SQL Editor** (botón "+" en la izquierda)
3. Selecciona **New Query**
4. **Copia y pega TODO el contenido** de: `src/backend/setup.sql`
5. Haz click en **RUN** (triángulo verde)
6. ✅ Todas las tablas se crearán con índices y RLS habilitado

---

### **Paso 2: Configurar Autenticación en Supabase**

1. Ve a **Authentication** → **Providers**
2. Habilita:
   - ✅ **Email** (por defecto)
   - ✅ **Google** (opcional, para OAuth)
   - ✅ **GitHub** (opcional)

3. Ve a **Authentication** → **URL Configuration**
4. En **Redirect URLs**, añade:
   ```
   http://localhost:8080
   https://tu-dominio.com
   ```

---

### **Paso 3: Probar el Backend Localmente**

```bash
npm run dev
```

Abre http://localhost:8080 y prueba:
- 🔑 **Login/Registro** en `/login` y `/registro`
- 🛍️ **Tienda** en `/tienda`
- 🎲 **Sorteos**
- 📰 **Noticias**

---

## 📡 Funciones Disponibles

### **Autenticación**
```typescript
import { authAPI } from '@/backend/api/auth';

// Login
const user = await authAPI.login(email, password);

// Registro
const newUser = await authAPI.register({
  email,
  password,
  nombres,
  apellidos,
  departamento
});

// Logout
await authAPI.logout();

// Obtener usuario actual
const currentUser = await authAPI.getCurrentUser();

// Escuchar cambios
const { data: { subscription } } = authAPI.onAuthStateChange(callback);
```

### **Tienda**
```typescript
import { tiendaAPI } from '@/backend/api/tienda';

// Obtener productos
const productos = await tiendaAPI.getProducts({ 
  categoria: 'albums',
  search: 'album name'
});

// Crear pedido
const pedido = await tiendaAPI.createOrder({
  user_id: userId,
  items: [{ producto_id, cantidad, precio_unitario }],
  total: 100,
  direccion_envio: { }
});
```

### **Sorteos**
```typescript
import { sorteosAPI } from '@/backend/api/sorteos';

// Obtener sorteos activos
const sorteos = await sorteosAPI.getActive();

// Participar
const participacion = await sorteosAPI.participate(sorteoId, userId);

// Obtener ganadores
const ganadores = await sorteosAPI.getWinners(sorteoId);
```

### **Eventos**
```typescript
import { eventosAPI } from '@/backend/api/eventos';

// Obtener eventos próximos
const eventos = await eventosAPI.getAll();

// Registrarse
const registro = await eventosAPI.register(eventId, userId, ticketType);

// Check-in
await eventosAPI.checkIn(eventId, ticketCode);
```

### **Noticias**
```typescript
import { noticiasAPI } from '@/backend/api/noticias';

// Obtener noticias
const noticias = await noticiasAPI.getAll({ 
  category: 'musica',
  page: 0,
  limit: 10
});

// Dar like
await noticiasAPI.likeArticle(articleId, userId);

// Comentar
const comentario = await noticiasAPI.addComment(articleId, userId, content);
```

---

## 🔐 Row Level Security (RLS)

✅ **Ya configurado**, pero debes saber:
- Solo usuarios autenticados pueden crear pedidos/comentarios
- Cada usuario solo ve sus propios datos
- Los productos, eventos y noticias son públicos

---

## 📦 Estructura de Datos

### **User**
```typescript
{
  id: UUID,
  email: string,
  nombres: string,
  apellidos: string,
  tipo_membresia: 'free' | 'stan' | 'super_fan' | 'ultimate',
  departamento: string,
  avatar_url?: string,
  verificado: boolean
}
```

### **Producto**
```typescript
{
  id: UUID,
  nombre: string,
  precio: number,
  precioOferta?: number,
  categoria: 'albums' | 'lightsticks' | 'photocards' | 'ropa' | 'accesorios' | 'posters' | 'otros',
  stock: number,
  destacado: boolean
}
```

### **Sorte**
```typescript
{
  id: UUID,
  titulo: string,
  estado: 'proximo' | 'activo' | 'finalizado',
  fecha_fin: timestamp,
  premio: { nombre, valor_estimado, cantidad }
}
```

---

## 🐛 Troubleshooting

### Error: "Missing Supabase environment variables"
- Verifica que `.env.local` esté en la **raíz del proyecto** (junto a `package.json`)
- Reinicia el servidor: `npm run dev`

### Error: "CORS error"
- Ve a Supabase → **Settings** → **API**
- En **Permissions**, añade: `http://localhost:8080`

### Las tablas no se crean
- Verifica que hayas pegado **TODO** el contenido de `setup.sql`
- Ejecuta el SQL en **pequeñas secciones** si es muy largo

---

## 🎯 Próximos Pasos

1. **Integrar en Componentes**: Usa los APIs en tus páginas (Login, Tienda, etc.)
2. **Agregar Validaciones**: Usa `Zod` para validar datos
3. **Manejar Errores**: Try/catch en los APIs
4. **Cargar Datos Reales**: Inserta productos, eventos, noticias en Supabase

---

¿Preguntas? Estoy aquí para ayudarte 🚀
