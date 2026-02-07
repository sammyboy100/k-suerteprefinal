import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, Calendar, Send, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { isValidDNI, isValidEmail, isValidPhone } from "@/frontend/utils/validators";
import { z } from "zod";

// Schema de validación con Zod
const reclamoSchema = z.object({
  tipoDocumento: z.enum(["dni", "ce", "pasaporte"]),
  numeroDocumento: z.string().min(8, "Documento inválido"),
  nombres: z.string().min(2, "Ingresa tu nombre completo").max(100),
  apellidos: z.string().min(2, "Ingresa tus apellidos").max(100),
  email: z.string().email("Email inválido"),
  telefono: z.string().min(9, "Teléfono inválido"),
  direccion: z.string().min(5, "Ingresa tu dirección").max(200),
  tipoReclamo: z.enum(["queja", "reclamo"]),
  detalleProducto: z.string().min(10, "Describe el producto o servicio").max(500),
  detalleReclamo: z.string().min(20, "Describe tu reclamo con más detalle").max(2000),
  pedido: z.string().min(10, "Indica qué solución esperas").max(500),
});

type ReclamoForm = z.infer<typeof reclamoSchema>;

const LibroReclamaciones = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Partial<ReclamoForm>>({
    tipoDocumento: "dni",
    tipoReclamo: "reclamo",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ReclamoForm, string>>>({});

  const handleChange = (field: keyof ReclamoForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Limpiar error al escribir
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validar con Zod
      const validated = reclamoSchema.parse(formData);
      
      // Validaciones adicionales específicas para Perú
      if (validated.tipoDocumento === "dni" && !isValidDNI(validated.numeroDocumento)) {
        setErrors({ numeroDocumento: "DNI debe tener 8 dígitos" });
        setIsSubmitting(false);
        return;
      }

      if (!isValidEmail(validated.email)) {
        setErrors({ email: "Email inválido" });
        setIsSubmitting(false);
        return;
      }

      if (!isValidPhone(validated.telefono)) {
        setErrors({ telefono: "Celular debe tener 9 dígitos y empezar con 9" });
        setIsSubmitting(false);
        return;
      }

      // Simulación de envío (aquí iría la lógica real)
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast({
        title: "Reclamo registrado",
        description: "Recibirás una respuesta en un máximo de 30 días hábiles.",
      });

      // Reset form
      setFormData({
        tipoDocumento: "dni",
        tipoReclamo: "reclamo",
      });
      
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Partial<Record<keyof ReclamoForm, string>> = {};
        error.errors.forEach(err => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as keyof ReclamoForm] = err.message;
          }
        });
        setErrors(fieldErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="container max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al inicio
            </Button>
          </Link>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Calendar className="w-4 h-4" />
            Conforme a Ley N° 29571
          </div>
        </div>
      </header>

      <main className="container max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Title */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold font-space mb-4">
              Libro de <span className="text-gradient-primary">Reclamaciones</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Conforme al Código de Protección y Defensa del Consumidor (Ley N° 29571). 
              Tu reclamo será atendido en un plazo máximo de 30 días hábiles.
            </p>
          </div>

          {/* Info Card */}
          <Card className="mb-8 border-primary/20 bg-primary/5">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground mb-1">¿Queja o Reclamo?</p>
                  <p><strong>Queja:</strong> Malestar o descontento respecto a la atención recibida.</p>
                  <p><strong>Reclamo:</strong> Disconformidad relacionada a los productos o servicios.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form */}
          <Card>
            <CardHeader>
              <CardTitle>Formulario de Reclamo</CardTitle>
              <CardDescription>
                Todos los campos son obligatorios. Tu información está protegida.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Datos Personales */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">1. Datos del Consumidor</h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="tipoDocumento">Tipo de Documento</Label>
                      <Select 
                        value={formData.tipoDocumento} 
                        onValueChange={(v) => handleChange("tipoDocumento", v)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dni">DNI</SelectItem>
                          <SelectItem value="ce">Carné de Extranjería</SelectItem>
                          <SelectItem value="pasaporte">Pasaporte</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="numeroDocumento">Número de Documento</Label>
                      <Input
                        id="numeroDocumento"
                        value={formData.numeroDocumento || ""}
                        onChange={(e) => handleChange("numeroDocumento", e.target.value)}
                        maxLength={12}
                      />
                      {errors.numeroDocumento && (
                        <p className="text-sm text-destructive">{errors.numeroDocumento}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nombres">Nombres</Label>
                      <Input
                        id="nombres"
                        value={formData.nombres || ""}
                        onChange={(e) => handleChange("nombres", e.target.value)}
                        maxLength={100}
                      />
                      {errors.nombres && (
                        <p className="text-sm text-destructive">{errors.nombres}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="apellidos">Apellidos</Label>
                      <Input
                        id="apellidos"
                        value={formData.apellidos || ""}
                        onChange={(e) => handleChange("apellidos", e.target.value)}
                        maxLength={100}
                      />
                      {errors.apellidos && (
                        <p className="text-sm text-destructive">{errors.apellidos}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Correo Electrónico</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email || ""}
                        onChange={(e) => handleChange("email", e.target.value)}
                        maxLength={255}
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive">{errors.email}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefono">Teléfono / Celular</Label>
                      <Input
                        id="telefono"
                        value={formData.telefono || ""}
                        onChange={(e) => handleChange("telefono", e.target.value)}
                        maxLength={9}
                      />
                      {errors.telefono && (
                        <p className="text-sm text-destructive">{errors.telefono}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="direccion">Dirección</Label>
                    <Input
                      id="direccion"
                      value={formData.direccion || ""}
                      onChange={(e) => handleChange("direccion", e.target.value)}
                      placeholder="Av./Jr./Calle, Número, Distrito, Provincia"
                      maxLength={200}
                    />
                    {errors.direccion && (
                      <p className="text-sm text-destructive">{errors.direccion}</p>
                    )}
                  </div>
                </div>

                {/* Tipo de Reclamo */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">2. Tipo de Reclamo</h3>
                  <RadioGroup
                    value={formData.tipoReclamo}
                    onValueChange={(v) => handleChange("tipoReclamo", v)}
                    className="flex gap-6"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="reclamo" id="reclamo" />
                      <Label htmlFor="reclamo">Reclamo</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="queja" id="queja" />
                      <Label htmlFor="queja">Queja</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Detalle del Reclamo */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">3. Detalle del Reclamo</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="detalleProducto">Producto o Servicio Contratado</Label>
                    <Textarea
                      id="detalleProducto"
                      value={formData.detalleProducto || ""}
                      onChange={(e) => handleChange("detalleProducto", e.target.value)}
                      placeholder="Describe el producto o servicio (ej: Suscripción Premium, Sorteo X, Producto de tienda)"
                      maxLength={500}
                      rows={2}
                    />
                    {errors.detalleProducto && (
                      <p className="text-sm text-destructive">{errors.detalleProducto}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="detalleReclamo">Descripción del Reclamo</Label>
                    <Textarea
                      id="detalleReclamo"
                      value={formData.detalleReclamo || ""}
                      onChange={(e) => handleChange("detalleReclamo", e.target.value)}
                      placeholder="Detalla los hechos que motivan tu reclamo (fechas, montos, etc.)"
                      maxLength={2000}
                      rows={5}
                    />
                    {errors.detalleReclamo && (
                      <p className="text-sm text-destructive">{errors.detalleReclamo}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pedido">Pedido del Consumidor</Label>
                    <Textarea
                      id="pedido"
                      value={formData.pedido || ""}
                      onChange={(e) => handleChange("pedido", e.target.value)}
                      placeholder="¿Qué solución esperas? (reembolso, cambio de producto, etc.)"
                      maxLength={500}
                      rows={2}
                    />
                    {errors.pedido && (
                      <p className="text-sm text-destructive">{errors.pedido}</p>
                    )}
                  </div>
                </div>

                {/* Submit */}
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground mb-4">
                    Al enviar este formulario, declaro que la información proporcionada es verídica 
                    y autorizo a K-Suerte a procesar mis datos para la gestión de este reclamo.
                  </p>
                  <Button 
                    type="submit" 
                    variant="ksuerte" 
                    size="lg" 
                    className="w-full md:w-auto"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Enviando..."
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Enviar Reclamo
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Company Info */}
          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p><strong>Razón Social:</strong> K-Suerte Perú S.A.C.</p>
            <p><strong>RUC:</strong> 20123456789</p>
            <p><strong>Dirección:</strong> Av. Javier Prado Este 123, San Isidro, Lima</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default LibroReclamaciones;
