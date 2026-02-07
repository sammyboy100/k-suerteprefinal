import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export const RegistrationSection = () => {
  const [formData, setFormData] = useState({
    nombres: "",
    apellidos: "",
    dni: "",
    celular: "",
    email: "",
    password: "",
    confirmPassword: "",
    plan: "",
    operacion: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      return;
    }
    toast.success("¡Registro enviado! Te contactaremos pronto.");
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="registro" className="py-24 bg-background">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-space font-black mb-4">
              REGISTRO <span className="text-gradient-primary">OFICIAL</span>
            </h2>
            <p className="text-muted-foreground">
              Únete a la comunidad K-Suerte y comienza a ganar
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Nombres
                </label>
                <Input
                  placeholder="Tu nombre"
                  value={formData.nombres}
                  onChange={(e) => handleChange("nombres", e.target.value)}
                  className="border-0 border-b-2 border-border rounded-none bg-transparent focus:border-primary transition-colors px-0"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Apellidos
                </label>
                <Input
                  placeholder="Tus apellidos"
                  value={formData.apellidos}
                  onChange={(e) => handleChange("apellidos", e.target.value)}
                  className="border-0 border-b-2 border-border rounded-none bg-transparent focus:border-primary transition-colors px-0"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  DNI
                </label>
                <Input
                  placeholder="12345678"
                  value={formData.dni}
                  onChange={(e) => handleChange("dni", e.target.value)}
                  className="border-0 border-b-2 border-border rounded-none bg-transparent focus:border-primary transition-colors px-0"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Celular
                </label>
                <Input
                  placeholder="999 999 999"
                  value={formData.celular}
                  onChange={(e) => handleChange("celular", e.target.value)}
                  className="border-0 border-b-2 border-border rounded-none bg-transparent focus:border-primary transition-colors px-0"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Correo Electrónico
              </label>
              <Input
                type="email"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="border-0 border-b-2 border-border rounded-none bg-transparent focus:border-primary transition-colors px-0"
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Contraseña
                </label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  className="border-0 border-b-2 border-border rounded-none bg-transparent focus:border-primary transition-colors px-0"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Repetir Contraseña
                </label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange("confirmPassword", e.target.value)}
                  className="border-0 border-b-2 border-border rounded-none bg-transparent focus:border-primary transition-colors px-0"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Plan
                </label>
                <Select onValueChange={(value) => handleChange("plan", value)}>
                  <SelectTrigger className="border-0 border-b-2 border-border rounded-none bg-transparent focus:border-primary transition-colors px-0">
                    <SelectValue placeholder="Selecciona un plan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">S/. 5 - Estándar</SelectItem>
                    <SelectItem value="10">S/. 10 - Premium</SelectItem>
                    <SelectItem value="20">S/. 20 - VIP Gold</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  N° Operación
                </label>
                <Input
                  placeholder="Número de transferencia"
                  value={formData.operacion}
                  onChange={(e) => handleChange("operacion", e.target.value)}
                  className="border-0 border-b-2 border-border rounded-none bg-transparent focus:border-primary transition-colors px-0"
                  required
                />
              </div>
            </div>

            <Button type="submit" variant="ksuerte" size="lg" className="w-full mt-8">
              VERIFICAR LOS DATOS
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              ¿Ya eres miembro?{" "}
              <a href="#" className="text-primary hover:underline font-medium">
                Inicia sesión
              </a>
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
