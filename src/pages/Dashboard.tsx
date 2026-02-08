import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  ShoppingBag,
  Gift,
  Star,
  Crown,
  Calendar,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  Ticket,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

type UsuarioRow = {
  id: string;
  email: string;
  nombres?: string | null;
  apellidos?: string | null;
  departamento?: string | null;
  ciudad?: string | null;
  direccion?: string | null;
  telefono?: string | null;

  // opcionales (si no existen, no rompe)
  puntos?: number | null;
  plan?: string | null; // "Premium" | "Free" etc.
  created_at?: string | null;
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, loading, signOut } = useAuth();

  const [activeTab, setActiveTab] = useState("resumen");
  const [perfil, setPerfil] = useState<UsuarioRow | null>(null);
  const [perfilLoading, setPerfilLoading] = useState(true);

  // (Opcional) luego aquí puedes cargar participaciones/premios/pedidos reales
  const [participations, setParticipations] = useState<any[]>([]);
  const [prizes, setPrizes] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  // Si no hay sesión, fuera
  useEffect(() => {
    if (!loading && !user) {
      navigate("/login");
    }
  }, [loading, user, navigate]);

  // Cargar perfil real desde tabla usuarios
  useEffect(() => {
    const fetchPerfil = async () => {
      if (!user?.id) return;
      setPerfilLoading(true);
      try {
        const { data, error } = await supabase
          .from("usuarios")
          .select("*")
          .eq("id", user.id)
          .single();

        if (error) throw error;
        setPerfil(data as UsuarioRow);
      } catch (e: any) {
        console.error("Error cargando perfil:", e);
        toast.error(e?.message || "No se pudo cargar tu perfil");
      } finally {
        setPerfilLoading(false);
      }
    };

    fetchPerfil();
  }, [user?.id]);

  const displayName = useMemo(() => {
    const nombres = perfil?.nombres?.trim();
    const apellidos = perfil?.apellidos?.trim();
    if (nombres || apellidos) return `${nombres ?? ""} ${apellidos ?? ""}`.trim();
    return perfil?.email || user?.email || "Usuario";
  }, [perfil, user?.email]);

  const memberSince = useMemo(() => {
    const iso = perfil?.created_at;
    if (!iso) return "—";
    const d = new Date(iso);
    return d.toLocaleDateString("es-PE", { month: "long", year: "numeric" });
  }, [perfil?.created_at]);

  const subscription = (perfil?.plan ?? "Free").toString();
  const points = Number(perfil?.puntos ?? 0);

  const nextLevel = 3000; // puedes hacerlo dinámico luego
  const progressPercent = nextLevel > 0 ? Math.min((points / nextLevel) * 100, 100) : 0;

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("Sesión cerrada");
      navigate("/login");
    } catch (e: any) {
      toast.error(e?.message || "No se pudo cerrar sesión");
    }
  };

  if (loading || perfilLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Cargando dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="font-space font-bold text-xl">
            K-<span className="text-gradient-primary">SUERTE</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-destructive"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Salir
            </Button>
          </div>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-4 py-8">
        {/* User Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 border-primary/20">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-4xl">
                  {"👤"}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h1 className="text-2xl font-bold">{displayName}</h1>

                    <Badge
                      variant="default"
                      className={
                        subscription.toLowerCase().includes("premium")
                          ? "bg-gradient-gold text-accent-foreground"
                          : "bg-muted text-foreground"
                      }
                    >
                      <Crown className="w-3 h-3 mr-1" />
                      {subscription}
                    </Badge>
                  </div>

                  <p className="text-muted-foreground mb-4">
                    Miembro desde {memberSince}
                  </p>

                  {/* Points Progress */}
                  <div className="max-w-md">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">{points} puntos</span>
                      <span className="text-muted-foreground">
                        {nextLevel} para el siguiente nivel
                      </span>
                    </div>
                    <Progress value={progressPercent} className="h-2" />
                  </div>
                </div>

                <div className="text-center">
                  <Link to="/tienda">
                    <Button variant="ksuerte">
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      Ir a la tienda
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-4 gap-2 bg-muted/50 p-1 mb-8">
            <TabsTrigger
              value="resumen"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Resumen
            </TabsTrigger>
            <TabsTrigger
              value="sorteos"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Mis Sorteos
            </TabsTrigger>
            <TabsTrigger
              value="premios"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Premios
            </TabsTrigger>
            <TabsTrigger
              value="pedidos"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Pedidos
            </TabsTrigger>
          </TabsList>

          {/* Resumen Tab */}
          <TabsContent value="resumen">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Sorteos activos</CardDescription>
                  <CardTitle className="text-3xl text-primary">
                    {participations.filter((p) => p.status === "activo").length}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {participations.reduce((acc, p) => acc + (p.tickets ?? 0), 0)} tickets en total
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Premios ganados</CardDescription>
                  <CardTitle className="text-3xl text-accent">{prizes.length}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {prizes[0]?.name ? `Último: ${prizes[0].name}` : "Aún no tienes premios"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Puntos acumulados</CardDescription>
                  <CardTitle className="text-3xl">{points}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Canjéalos por premios</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <h3 className="font-semibold mb-4">Acciones rápidas</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Ticket, label: "Ver sorteos activos", href: "/eventos" },
                { icon: Gift, label: "Canjear puntos", href: "/tienda" },
                { icon: Heart, label: "Lista de deseos", href: "/tienda" },
                { icon: Star, label: "Mejorar plan", href: "#" },
              ].map((action) => (
                <Link key={action.label} to={action.href}>
                  <Card className="hover:border-primary/50 transition-colors cursor-pointer">
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <action.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-medium text-sm">{action.label}</span>
                      <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          {/* Sorteos Tab */}
          <TabsContent value="sorteos">
            <div className="space-y-4">
              {participations.length === 0 ? (
                <Card>
                  <CardContent className="p-6 text-muted-foreground">
                    Aún no participas en sorteos.
                  </CardContent>
                </Card>
              ) : (
                participations.map((p) => (
                  <Card key={p.id}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Trophy className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">{p.raffle}</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            {p.date}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={p.status === "activo" ? "default" : "secondary"}>
                          {p.status}
                        </Badge>
                        <p className="text-sm text-muted-foreground mt-1">{p.tickets} tickets</p>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Premios Tab */}
          <TabsContent value="premios">
            <div className="space-y-4">
              {prizes.length === 0 ? (
                <Card>
                  <CardContent className="p-6 text-muted-foreground">
                    Aún no tienes premios.
                  </CardContent>
                </Card>
              ) : (
                prizes.map((prize) => (
                  <Card key={prize.id}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                          <Gift className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <h4 className="font-medium">{prize.name}</h4>
                          <p className="text-sm text-muted-foreground">{prize.date}</p>
                        </div>
                      </div>
                      <Badge variant={prize.status === "entregado" ? "default" : "secondary"}>
                        {prize.status}
                      </Badge>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Pedidos Tab */}
          <TabsContent value="pedidos">
            <div className="space-y-4">
              {orders.length === 0 ? (
                <Card>
                  <CardContent className="p-6 text-muted-foreground">
                    Aún no tienes pedidos.
                  </CardContent>
                </Card>
              ) : (
                orders.map((order) => (
                  <Card key={order.id}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                          <ShoppingBag className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-medium">{order.id}</h4>
                          <p className="text-sm text-muted-foreground">
                            {order.items} productos • {order.date}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={order.status === "Entregado" ? "default" : "secondary"}>
                          {order.status}
                        </Badge>
                        <p className="font-medium mt-1">S/{Number(order.total).toFixed(2)}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Subscription Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Card className="bg-gradient-to-r from-accent/10 to-accent/5 border-accent/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Crown className="w-6 h-6 text-accent" />
                    <h3 className="text-xl font-bold">
                      {subscription.toLowerCase().includes("premium") ? "Plan Premium" : "Plan Free"}
                    </h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    {subscription.toLowerCase().includes("premium")
                      ? "Disfruta de beneficios exclusivos: 3x tickets en sorteos, envío gratis y acceso anticipado a nuevos sorteos."
                      : "Accede a sorteos y acumula puntos. Mejora a Premium para más beneficios."}
                  </p>
                  <div className="flex gap-2">
                    <Badge className="bg-accent/20 text-accent">Tickets</Badge>
                    <Badge className="bg-accent/20 text-accent">Puntos</Badge>
                    <Badge className="bg-accent/20 text-accent">Promos</Badge>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm text-muted-foreground mb-1">Tu plan actual</p>
                  <p className="text-2xl font-bold text-accent">
                    {subscription.toLowerCase().includes("premium") ? "S/29.90/mes" : "Gratis"}
                  </p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Gestionar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
