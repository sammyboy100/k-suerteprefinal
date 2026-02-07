import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, FileText, Calendar, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Terminos = () => {
  const lastUpdated = "5 de febrero de 2026";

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
            Actualizado: {lastUpdated}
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
              <FileText className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold font-space mb-4">
              Términos y <span className="text-gradient-primary">Condiciones</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Al utilizar K-Suerte, aceptas estos términos. Lee atentamente antes de participar en nuestros sorteos.
            </p>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  1. Aceptación de Términos
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Al acceder y utilizar la plataforma K-Suerte ("nosotros", "la plataforma"), 
                  usted acepta quedar vinculado por estos Términos y Condiciones. Si no está 
                  de acuerdo con alguna parte de estos términos, no podrá acceder al servicio.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">2. Elegibilidad para Participar</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Debes ser mayor de 18 años o contar con autorización de un tutor legal.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Debes residir en Perú y contar con DNI válido.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Solo se permite una cuenta por persona física.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Los empleados de K-Suerte y sus familiares directos no pueden participar.
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">3. Suscripciones y Pagos</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    K-Suerte ofrece planes de suscripción (Gratis, Premium y VIP) con diferentes 
                    beneficios. Los pagos se procesan de forma segura a través de pasarelas 
                    autorizadas por la SBS.
                  </p>
                  <p>
                    <strong className="text-foreground">Renovación automática:</strong> Las suscripciones 
                    se renuevan automáticamente al final de cada período. Puedes cancelar en cualquier 
                    momento desde tu panel de usuario.
                  </p>
                  <p>
                    <strong className="text-foreground">Política de reembolso:</strong> Los pagos no son 
                    reembolsables una vez procesados, excepto en casos de error técnico comprobado.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">4. Conducta del Usuario</h2>
                <p className="text-muted-foreground mb-4">Está prohibido:</p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Crear múltiples cuentas para aumentar probabilidades de ganar</li>
                  <li>• Usar bots, scripts o automatizaciones</li>
                  <li>• Compartir credenciales de acceso con terceros</li>
                  <li>• Intentar manipular o interferir con el sistema de sorteos</li>
                  <li>• Proporcionar información falsa o documentos fraudulentos</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">5. Propiedad Intelectual</h2>
                <p className="text-muted-foreground">
                  Todo el contenido de K-Suerte, incluyendo logos, diseños, textos e imágenes, 
                  está protegido por derechos de autor. No está permitida su reproducción sin 
                  autorización expresa por escrito.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">6. Limitación de Responsabilidad</h2>
                <p className="text-muted-foreground">
                  K-Suerte no será responsable por daños indirectos, incidentales o consecuentes 
                  derivados del uso de la plataforma. Nos reservamos el derecho de suspender o 
                  cancelar cuentas que violen estos términos.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">7. Modificaciones</h2>
                <p className="text-muted-foreground">
                  Nos reservamos el derecho de modificar estos términos en cualquier momento. 
                  Los cambios serán notificados por correo electrónico y/o mediante aviso en 
                  la plataforma. El uso continuado del servicio constituye aceptación de los 
                  nuevos términos.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">8. Ley Aplicable</h2>
                <p className="text-muted-foreground">
                  Estos términos se rigen por las leyes de la República del Perú. Cualquier 
                  controversia será sometida a los tribunales competentes de Lima.
                </p>
              </CardContent>
            </Card>

            {/* Contact */}
            <div className="text-center py-8 border-t">
              <p className="text-muted-foreground mb-4">
                ¿Tienes dudas sobre estos términos?
              </p>
              <Button variant="outline" asChild>
                <a href="mailto:legal@ksuerte.pe">Contactar a Legal</a>
              </Button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Terminos;
