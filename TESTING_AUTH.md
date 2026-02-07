# 🧪 Guía de Testing - Autenticación y Registro

## ✅ Lo que está conectado

1. **AuthContext** → `src/context/AuthContext.tsx`
   - Maneja estado de autenticación global
   - Funciones: `signUp()`, `signIn()`, `signOut()`
   - Hook: `useAuth()` para acceder desde componentes

2. **Login** → `src/pages/Login.tsx` 
   - Conectado a `authAPI.signIn()`
   - Redirecciona a `/dashboard` al iniciar sesión

3. **Registro** → `src/pages/Registro.tsx`
   - Conectado a `authAPI.signUp()`
   - Formulario de 4 pasos
   - Guarda datos en tabla `usuarios`

4. **App.tsx**
   - AuthProvider envuelve toda la app
   - Estado de autenticación disponible globalmente

---

## 🚀 Pasos para Probar

### **Paso 1: Inicia el servidor**
```bash
npm run dev
```

Abre http://localhost:8080

---

### **Paso 2: Crea un usuario de prueba**

1. Haz click en **"Regístrate aquí"** o ve a `/registro`

2. **Formulario - Paso 1 (Datos Personales):**
   - ✍️ Nombres: `Juan`
   - ✍️ Apellidos: `Pérez`
   - 📧 Email: `juan@test.com`
   - 🪪 DNI: `12345678`
   - 👤 Género: `Masculino`
   - 🎂 Fecha nacimiento: `1990-05-15`
   - Haz click en **"Continuar"**

3. **Formulario - Paso 2 (Ubicación):**
   - 📱 Celular: `999888777`
   - 📍 Departamento: `Lima`
   - 🏙️ Ciudad: `Lima`
   - 🏠 Dirección: `Av. Principal 123`
   - Haz click en **"Continuar"**

4. **Formulario - Paso 3 (Preferencias):**
   - 🎵 Grupo favorito: `BLACKPINK`
   - 📱 Red social: `TikTok`
   - Haz click en **"Continuar"**

5. **Formulario - Paso 4 (Seguridad):**
   - 🔐 Contraseña: `Password123!`
   - 🔐 Confirmar: `Password123!`
   - ✅ Acepta términos y condiciones
   - Haz click en **"Crear Cuenta"**

**Resultado esperado:** ✅ Mensaje "¡Cuenta creada exitosamente!" y redirecciona a `/dashboard`

---

### **Paso 3: Inicia Sesión**

1. Ve a `/login`

2. **Formulario de Login:**
   - 📧 Email: `juan@test.com`
   - 🔐 Contraseña: `Password123!`
   - Haz click en **"Iniciar Sesión"**

**Resultado esperado:** ✅ Mensaje "¡Bienvenido de vuelta!" y redirecciona a `/dashboard`

---

## 🔍 Verificar en la Base de Datos

Para confirmar que los datos se guardaron en Supabase:

1. Ve a https://app.supabase.com → Tu Proyecto

2. Ve a **Table Editor** → **Tabla `usuarios`**

3. Deberías ver una fila con:
   - ✅ `id` (UUID generado)
   - ✅ `email: juan@test.com`
   - ✅ `nombres: Juan`
   - ✅ `apellidos: Pérez`
   - ✅ `dni: 12345678`
   - ✅ `telefono: 999888777`
   - ✅ `departamento: Lima`
   - ✅ `ciudad: Lima`
   - ✅ `direccion: Av. Principal 123`
   - ✅ `activo: true`
   - ✅ `created_at: fecha actual`

4. Ve a **Authentication** → **Users** y verás:
   - ✅ `juan@test.com` registrado
   - ✅ Email verificado (o pendiente, depende de config)

---

## 🧠 Cómo Funciona el Flujo

```
Usuario hace click en "Registrarse"
              ↓
Completa formulario en 4 pasos
              ↓
Hace click en "Crear Cuenta"
              ↓
handleSubmit() llama a signUp(email, password, userData)
              ↓
signUp() llama a supabase.auth.signUp()
              ↓
✅ Supabase crea usuario en auth.users
              ↓
signUp() inserta datos en tabla usuarios
              ↓
✅ Usuario guardado en database
              ↓
Redirige a /dashboard
              ↓
AuthContext obtiene el usuario y lo almacena en state
```

---

## 🆘 Errores Comunes y Soluciones

### ❌ "Error: CORS"
**Solución:**
- Ve a Supabase → Settings → API → CORS Allowed Origins
- Agrega: `http://localhost:8080`

### ❌ "Error: User already exists"
**Solución:**
- El email ya está registrado
- Usa un email diferente en el formulario
- O elimina el usuario anterior en Supabase Auth

### ❌ "Error: Relation usuarios does not exist"
**Solución:**
- Las tablas no se crearon
- Ejecuta el SQL completo de `src/backend/setup.sql` en Supabase SQL Editor

### ❌ "Error: Missing environment variables"
**Solución:**
- Verifica que `.env.local` existe en la raíz
- Reinicia el servidor: `npm run dev`

### ❌ "Error: RLS violation"
**Solución:**
- Las políticas RLS están rechazando la inserción
- Verifica que el usuario está autenticado
- O redisble RLS temporalmente para debugging

---

## ✨ Siguientes Pasos

Una vez que Login y Registro funcionan:

1. **Actualizar Dashboard** para mostrar datos del usuario
2. **Implementar Logout** en Navbar
3. **Agregar Protección de Rutas** (PrivateRoute)
4. **Conectar Tienda, Eventos, Noticias** con datos reales de base de datos

---

## 📊 Usuarios de Prueba Recomendados

**Usuario 1:**
- Email: `fan1@ksuerte.com`
- Contraseña: `Test1234!`
- Grupo: BTS
- Departamento: Lima

**Usuario 2:**
- Email: `fan2@ksuerte.com`
- Contraseña: `Test1234!`
- Grupo: BLACKPINK
- Departamento: Surcof

---

¿Todo funcionó? ¡Felicidades! 🎉 Ahora el backend está completamente integrado.

¿Tienes problemas? ¡Avísame! 🚀
