import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminStats } from "@/components/admin/AdminStats";
import { EditableContent } from "@/components/admin/EditableContent";
import { BarChart3, PieChart, Package, ShoppingBag, Activity, Gift, Trophy, Ticket } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const recentUsers = [
  { id: 1, name: "María García", email: "maria@email.com", plan: "Premium", date: "Hace 2 min" },
  { id: 2, name: "Carlos López", email: "carlos@email.com", plan: "Gratis", date: "Hace 15 min" },
  { id: 3, name: "Lucía Rodríguez", email: "lucia@email.com", plan: "Premium", date: "Hace 1 hora" },
  { id: 4, name: "Diego Sánchez", email: "diego@email.com", plan: "Gratis", date: "Hace 2 horas" },
  { id: 5, name: "Ana Vargas", email: "ana@email.com", plan: "VIP", date: "Hace 3 horas" },
];

const activeRaffles = [
  { id: 1, name: "Entradas BLACKPINK Lima", participants: 1234, endDate: "28 Feb 2026", prize: "S/2,500" },
  { id: 2, name: "Lightstick BTS Oficial", participants: 567, endDate: "15 Feb 2026", prize: "S/180" },
  { id: 3, name: "Meet & Greet SEVENTEEN", participants: 2341, endDate: "10 Mar 2026", prize: "S/5,000" },
];

const topProducts = [
  { name: "BTS Lightstick", sales: 156, revenue: "S/29,546" },
  { name: "Skincare Set Coreano", sales: 98, revenue: "S/24,490" },
  { name: "BLACKPINK Album", sales: 87, revenue: "S/13,899" },
  { name: "Ramen Pack x12", sales: 234, revenue: "S/16,361" },
];

const Admin = () => {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />

      <main className="container max-w-7xl mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-space">Panel de Administración</h1>
          <p className="text-muted-foreground">Bienvenido de vuelta. Aquí tienes un resumen de K-Suerte.</p>
        </div>

        <AdminStats />

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="usuarios">Usuarios</TabsTrigger>
            <TabsTrigger value="sorteos">Sorteos</TabsTrigger>
            <TabsTrigger value="tienda">Tienda</TabsTrigger>
            <TabsTrigger value="contenido">Editar Contenido</TabsTrigger>
          </TabsList>

          {/* General Tab */}
          <TabsContent value="general">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Chart Placeholder */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Ingresos Mensuales
                  </CardTitle>
                  <CardDescription>Comparativa últimos 6 meses</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg">
                    <div className="text-center text-muted-foreground">
                      <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>Gráfico de ingresos</p>
                      <p className="text-sm">(Integrar con Lovable Cloud)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Subscription Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5" />
                    Distribución de Suscripciones
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { label: "Premium", value: 45, color: "bg-primary" },
                      { label: "VIP", value: 15, color: "bg-accent" },
                      { label: "Gratis", value: 40, color: "bg-muted-foreground" },
                    ].map((plan) => (
                      <div key={plan.label}>
                        <div className="flex justify-between text-sm mb-1">
                          <span>{plan.label}</span>
                          <span className="font-medium">{plan.value}%</span>
                        </div>
                        <Progress value={plan.value} className={`h-2 ${plan.color}`} />
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-primary">2,355</p>
                      <p className="text-xs text-muted-foreground">Premium</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-accent">785</p>
                      <p className="text-xs text-muted-foreground">VIP</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">2,094</p>
                      <p className="text-xs text-muted-foreground">Gratis</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Usuarios Tab */}
          <TabsContent value="usuarios">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Usuarios Recientes</CardTitle>
                    <CardDescription>Últimos registros en la plataforma</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    Ver todos
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Usuario</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Registro</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant={user.plan === "VIP" ? "default" : user.plan === "Premium" ? "secondary" : "outline"}>
                            {user.plan}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{user.date}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">Ver perfil</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sorteos Tab */}
          <TabsContent value="sorteos">
            <div className="grid gap-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Sorteos Activos</h3>
                <Button variant="ksuerte">
                  <Trophy className="w-4 h-4 mr-2" />
                  Crear sorteo
                </Button>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {activeRaffles.map((raffle) => (
                  <Card key={raffle.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Ticket className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium line-clamp-1">{raffle.name}</h4>
                          <p className="text-sm text-muted-foreground">Finaliza: {raffle.endDate}</p>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <div>
                          <p className="text-muted-foreground">Participantes</p>
                          <p className="font-bold text-lg">{raffle.participants.toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-muted-foreground">Valor premio</p>
                          <p className="font-bold text-lg text-accent">{raffle.prize}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="w-full mt-4">
                        Gestionar
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Tienda Tab */}
          <TabsContent value="tienda">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Productos Más Vendidos</CardTitle>
                    <Button variant="outline" size="sm">
                      <Package className="w-4 h-4 mr-2" />
                      Agregar producto
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead className="text-center">Ventas</TableHead>
                        <TableHead className="text-right">Ingresos</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {topProducts.map((product) => (
                        <TableRow key={product.name}>
                          <TableCell className="font-medium">{product.name}</TableCell>
                          <TableCell className="text-center">{product.sales}</TableCell>
                          <TableCell className="text-right font-medium text-accent">{product.revenue}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Resumen de Inventario</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { label: "Productos en stock", value: 156, icon: Package },
                      { label: "Stock bajo (< 10)", value: 8, icon: Activity },
                      { label: "Pedidos pendientes", value: 23, icon: ShoppingBag },
                      { label: "Envíos hoy", value: 12, icon: Gift },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-center gap-3">
                          <item.icon className="w-5 h-5 text-muted-foreground" />
                          <span>{item.label}</span>
                        </div>
                        <span className="font-bold">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Editar Contenido Tab */}
          <TabsContent value="contenido">
            <EditableContent />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Admin;
