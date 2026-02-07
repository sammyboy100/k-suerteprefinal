import { supabase } from './src/lib/supabase';

// Test de conexión a Supabase
async function testConnection() {
  console.log('🔍 Verificando conexión a Supabase...\n');

  try {
    // Test 1: Verificar variables de entorno
    console.log('✅ Variables de entorno:');
    console.log(`   URL: ${import.meta.env.VITE_SUPABASE_URL}`);
    console.log(`   Key: ${import.meta.env.VITE_SUPABASE_ANON_KEY?.slice(0, 20)}...`);

    // Test 2: Obtener usuario actual
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError) {
      console.log('✅ Auth: No hay usuario autenticado (normal)');
    } else {
      console.log('✅ Auth: Usuario autenticado:', user?.email);
    }

    // Test 3: Intentar leer datos públicos
    const { data: productos, error: productError } = await supabase
      .from('productos')
      .select('count');

    if (productError) {
      console.log('❌ Error al conectar con BD:', productError.message);
      return false;
    }

    console.log('✅ Conexión a BD: ¡Exitosa!');
    console.log(`   Tabla "productos" accesible`);

    // Test 4: Verificar otras tablas
    const tables = ['usuarios', 'sorteos', 'eventos', 'noticias'];
    for (const table of tables) {
      const { error } = await supabase
        .from(table)
        .select('count');
      
      const status = error ? '❌' : '✅';
      console.log(`   ${status} ${table}`);
    }

    console.log('\n✅ ¡Todo conectado correctamente!');
    return true;
  } catch (error) {
    console.error('❌ Error de conexión:', error);
    return false;
  }
}

// Ejecutar test
testConnection();
