import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle } from "lucide-react";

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
    message: "🔄 Verificando conexión Supabase...",
  });

  useEffect(() => {
    const checkConnection = async () => {
      try {
        console.log("🔵 Iniciando test Supabase...");

        // ✅ Test 1: Ping básico a Supabase (Auth)
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        console.log("👤 Usuario actual:", user);
        if (userError) console.log("⚠️ Auth error:", userError);

        // ✅ Test 2: Verificar acceso a tablas
        const tableNames = [
          "usuarios",
          "productos",
          "sorteos",
          "eventos",
          "noticias",
        ];

        const tables: Record<string, boolean> = {};

        for (const table of tableNames) {
          try {
            console.log(`📊 Probando tabla: ${table}`);

            const { error } = await supabase
              .from(table)
              .select("*")
              .limit(1);

            if (error) {
              console.log(`❌ Error en tabla ${table}:`, error.message);
              tables[table] = false;
            } else {
              console.log(`✅ Tabla OK: ${table}`);
              tables[table] = true;
            }
          } catch (err) {
            console.log(`❌ Error crítico tabla ${table}:`, err);
            tables[table] = false;
          }
        }

        const allTablesOk = Object.values(tables).every(Boolean);

        console.log("📊 Resultado final tablas:", tables);

        setStatus({
          connected: allTablesOk,
          user,
          tables,
          message: allTablesOk
            ? "✅ Supabase conectado correctamente"
            : "⚠️ Supabase conectado pero algunas tablas fallan",
        });
      } catch (error: any) {
        console.log("💥 Error conexión Supabase:", error);

        setStatus({
          connected: false,
          user: null,
          tables: {},
          message: `❌ Error conexión: ${error.message}`,
        });
      }
    };

    checkConnection();
  }, []);

  return (
    <div className="p-4 space-y-3">
      <Alert variant={status.connected ? "default" : "destructive"}>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{status.message}</AlertDescription>
      </Alert>

      {status.user && (
        <div className="text-sm">
          <p>👤 Usuario logueado: {status.user.email}</p>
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
