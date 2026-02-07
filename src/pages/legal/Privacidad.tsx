import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Lock, Calendar, Eye, Database, Shield, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Privacidad = () => {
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
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold font-space mb-4">
              Políticas de <span className="text-gradient-primary">Privacidad</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tu privacidad es importante para nosotros. Esta política explica cómo recopilamos, 
              usamos y protegemos tu información personal.
            </p>
          </div>

          {/* Quick Summary */}
          <Card className="mb-8 border-primary/20 bg-primary/5">
            <CardContent className="p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary" />
                Resumen Rápido
              </h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-start gap-2">
                  <Database className="w-4 h-4 text-primary mt-1 shrink-0" />
                  <span className="text-muted-foreground">Solo recopilamos datos necesarios para el servicio</span>
                </div>
                <div className="flex items-start gap-2">
                  <Shield className="w-4 h-4 text-primary mt-1 shrink-0" />
                  <span className="text-muted-foreground">Tus datos están encriptados y seguros</span>
                </div>
                <div className="flex items-start gap-2">
                  <UserCheck className="w-4 h-4 text-primary mt-1 shrink-0" />
                  <span className="text-muted-foreground">Nunca vendemos tu información a terceros</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Content */}
          <div className="space-y-8">
            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">1. Información que Recopilamos</h2>
                <div className="space-y-4 text-muted-foreground">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Datos de registro:</h4>
                    <ul className="space-y-1 ml-4">
                      <li>• Nombre completo y DNI</li>
                      <li>• Correo electrónico y número de celular</li>
                      <li>• Fecha de nacimiento</li>
                      <li>• Dirección de entrega (opcional)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Datos de uso:</h4>
                    <ul className="space-y-1 ml-4">
                      <li>• Historial de participación en sorteos</li>
                      <li>• Preferencias y configuración de cuenta</li>
                      <li>• Datos de navegación (IP, dispositivo, navegador)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">2. Uso de la Información</h2>
                <p className="text-muted-foreground mb-4">Utilizamos tus datos para:</p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Gestionar tu cuenta y participaciones en sorteos</li>
                  <li>• Procesar pagos y enviar premios a ganadores</li>
                  <li>• Enviar notificaciones sobre sorteos y promociones</li>
                  <li>• Mejorar nuestros servicios y experiencia de usuario</li>
                  <li>• Cumplir con obligaciones legales y regulatorias</li>
                  <li>• Prevenir fraudes y actividades sospechosas</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  3. Seguridad de Datos
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Implementamos medidas de seguridad técnicas y organizativas para proteger 
                    tu información:
                  </p>
                  <ul className="space-y-2">
                    <li>• Encriptación SSL/TLS en todas las comunicaciones</li>
                    <li>• Almacenamiento seguro con encriptación AES-256</li>
                    <li>• Acceso restringido solo a personal autorizado</li>
                    <li>• Monitoreo continuo de seguridad y detección de amenazas</li>
                    <li>• Auditorías periódicas de seguridad</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">4. Compartir Información</h2>
                <p className="text-muted-foreground mb-4">
                  <strong className="text-foreground">No vendemos tu información personal.</strong> 
                  {" "}Solo compartimos datos en los siguientes casos:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Proveedores de pago para procesar transacciones</li>
                  <li>• Servicios de envío para entregar premios</li>
                  <li>• Autoridades legales cuando sea requerido por ley</li>
                  <li>• Auditorías de sorteos para garantizar transparencia</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">5. Tus Derechos</h2>
                <p className="text-muted-foreground mb-4">
                  Conforme a la Ley N° 29733 (Ley de Protección de Datos Personales), tienes derecho a:
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-muted-foreground">
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <strong className="text-foreground">Acceso:</strong> Solicitar copia de tus datos
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <strong className="text-foreground">Rectificación:</strong> Corregir datos inexactos
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <strong className="text-foreground">Cancelación:</strong> Eliminar tus datos
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <strong className="text-foreground">Oposición:</strong> Limitar el uso de datos
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Para ejercer estos derechos, escríbenos a privacidad@ksuerte.pe
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">6. Retención de Datos</h2>
                <p className="text-muted-foreground">
                  Conservamos tus datos mientras mantengas una cuenta activa. Tras la cancelación, 
                  los datos se eliminan en un plazo de 30 días, excepto aquellos requeridos por 
                  obligaciones legales (hasta 5 años para registros fiscales).
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">7. Menores de Edad</h2>
                <p className="text-muted-foreground">
                  K-Suerte no está dirigido a menores de 18 años. No recopilamos intencionalmente 
                  información de menores. Si detectamos una cuenta de un menor, procederemos a 
                  eliminarla y sus datos asociados.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">8. Contacto</h2>
                <p className="text-muted-foreground mb-4">
                  Para consultas sobre privacidad o ejercer tus derechos:
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p><strong className="text-foreground">Email:</strong> privacidad@ksuerte.pe</p>
                  <p><strong className="text-foreground">Responsable:</strong> Oficial de Protección de Datos</p>
                  <p><strong className="text-foreground">Dirección:</strong> Av. Javier Prado Este 123, San Isidro, Lima</p>
                </div>
              </CardContent>
            </Card>

            {/* Footer */}
            <div className="text-center py-8 border-t">
              <p className="text-muted-foreground mb-4">
                ¿Preguntas sobre tu privacidad?
              </p>
              <Button variant="outline" asChild>
                <a href="mailto:privacidad@ksuerte.pe">Contactar a Privacidad</a>
              </Button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Privacidad;
