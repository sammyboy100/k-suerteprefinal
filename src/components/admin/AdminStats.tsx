import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  DollarSign,
  Trophy,
  ShoppingBag,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";

type StatKey = "usuarios" | "ingresos" | "sorteos" | "pedidos";

type StatItem = {
  key: StatKey;
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: any;
  color: string;
  bgColor: string;
};

function startOfMonthISO() {
  const d = new Date();
  const first = new Date(d.getFullYear(), d.getMonth(), 1);
  return first.toISOString();
}

export const AdminStats = () => {
  const [loading, setLoading] = useState(true);

  const [usuariosCount, setUsuariosCount] = useState<number>(0);
  const [sorteosActivosCount, setSorteosActivosCount] = useState<number>(0);
  const [pedidosCount, setPedidosCount] = useState<number>(0);
  const [ingresosMes, setIngresosMes] = useState<number>(0);

  useEffect(() => {
    let isMounted = true;

    const safeCount = async (table: string, filter?: (q: any) => any) => {
      try {
        let q = supabase.from(table).select("*", { count: "exact", head: true });
        if (filter) q = filter(q);
        const { count, error } = await q;
        if (error) throw error;
        return count ?? 0;
      } catch {
        return 0; // si tabla no existe o error, devolvemos 0
      }
    };

    const fetchStats = async () => {
      setLoading(true);

      try {
        const [
          uCount,
          sCount,
          pCount,
          ingresos,
        ] = await Promise.all([
          safeCount("usuarios"),
          safeCount("sorteos", (q) => q.eq("estado", "activo")),
          safeCount("pedidos", (q) => q.neq("estado", "cancelado")),
          (async () => {
            // Si no tienes pedidos/columna total, esto devuelve 0 sin romper
            try {
              const { data, error } = await supabase
                .from("pedidos")
                .select("total, created_at")
                .gte("created_at", startOfMonthISO());

              if (error) throw error;
              const sum = (data ?? []).reduce((acc: number, row: any) => {
                const n = Number(row.total);
                return acc + (Number.isFinite(n) ? n : 0);
              }, 0);

              return sum;
            } catch {
              return 0;
            }
          })(),
        ]);

        if (!isMounted) return;

        setUsuariosCount(uCount);
        setSorteosActivosCount(sCount);
        setPedidosCount(pCount);
        setIngresosMes(ingresos);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, []);

  const stats: StatItem[] = useMemo(() => {
    return [
      {
        key: "usuarios",
        title: "Usuarios Totales",
        value: loading ? "..." : usuariosCount.toLocaleString(),
        change: "",
        trend: "up",
        icon: Users,
        color: "text-primary",
        bgColor: "bg-primary/10",
      },
      {
        key: "ingresos",
        title: "Ingresos del Mes",
        value: loading ? "..." : `S/${ingresosMes.toFixed(2)}`,
        change: "",
        trend: "up",
        icon: DollarSign,
        color: "text-accent",
        bgColor: "bg-accent/10",
      },
      {
        key: "sorteos",
        title: "Sorteos Activos",
        value: loading ? "..." : sorteosActivosCount.toLocaleString(),
        change: "",
        trend: "up",
        icon: Trophy,
        color: "text-primary",
        bgColor: "bg-primary/10",
      },
      {
        key: "pedidos",
        title: "Pedidos Tienda",
        value: loading ? "..." : pedidosCount.toLocaleString(),
        change: "",
        trend: "up",
        icon: ShoppingBag,
        color: "text-muted-foreground",
        bgColor: "bg-muted",
      },
    ];
  }, [loading, usuariosCount, sorteosActivosCount, pedidosCount, ingresosMes]);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}
                >
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>

                {/* Si quieres % cambios reales, hay que calcularlo con histórico */}
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  {stat.change || ""}
                </div>
              </div>

              <h3 className="text-2xl font-bold">{stat.value}</h3>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};
