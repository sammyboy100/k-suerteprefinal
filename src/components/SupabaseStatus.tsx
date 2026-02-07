import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, AlertCircle } from 'lucide-react';

export function SupabaseStatus() {
  const [status, setStatus] = useState<{
    connected: boolean;
    user: any;
    tables: Record<string, boolean>;
    message: string;
  }>({
    connected: false,
    user: null,
    tables: {},
    message: 'Verificando...',
  });

  useEffect(() => {
    const checkConnection = async () => {
      try {
        // Test 1: Obtener usuario actual
        const { data: { user } } = await supabase.auth.getUser();

        // Test 2: Verificar acceso a tablas
        const tableNames = ['usuarios', 'productos', 'sorteos', 'eventos', 'noticias'];
        const tables: Record<string, boolean> = {};

        for (const table of tableNames) {
          const { error } = await supabase
            .from(table)
            .select('count');
          tables[table] = !error;
        }

        const allTablesOk = Object.values(tables).every(v => v);

        setStatus({
          connected: allTablesOk,
          user,
          tables,
          message: allTablesOk ? '✅ Supabase conectado correctamente' : '⚠️ Algunas tablas no están disponibles',
        });
      } catch (error: any) {
        setStatus({
          connected: false,
          user: null,
          tables: {},
          message: `❌ Error: ${error.message}`,
        });
      }
    };

    checkConnection();
  }, []);

  return (
    <div className="p-4 space-y-3">
      <Alert variant={status.connected ? 'default' : 'destructive'}>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{status.message}</AlertDescription>
      </Alert>

      {status.user && (
        <div className="text-sm">
          <p>👤 Usuario: {status.user.email}</p>
        </div>
      )}

      <div className="text-sm space-y-1">
        <p className="font-bold">📊 Estado de Tablas:</p>
        {Object.entries(status.tables).map(([table, ok]) => (
          <div key={table} className="flex items-center gap-2">
            {ok ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-600" />
            )}
            <span>{table}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
