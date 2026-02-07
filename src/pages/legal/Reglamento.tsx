import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Trophy, Calendar, Users, Gift, AlertTriangle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Reglamento = () => {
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
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 mb-6">
              <Trophy className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-4xl font-bold font-space mb-4">
              Reglamento de <span className="text-gradient-primary">Sorteos</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Conoce las reglas oficiales de nuestros sorteos. Transparencia y fairplay 
              garantizados para todos los participantes.
            </p>
          </div>

          {/* Important Notice */}
          <Card className="mb-8 border-accent/30 bg-accent/5">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-6 h-6 text-accent shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Aviso Importante</h3>
                  <p className="text-muted-foreground text-sm">
                    Todos nuestros sorteos son supervisados por un notario público y cumplen 
                    con la normativa peruana vigente. La participación implica aceptación 
                    de este reglamento.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Content */}
          <div className="space-y-8">
            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  1. Participantes Elegibles
                </h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                    <span>Personas naturales mayores de 18 años con DNI peruano vigente.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                    <span>Residentes en territorio peruano.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                    <span>Usuarios con cuenta activa y verificada en K-Suerte.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                    <span>Menores de 18 años pueden participar con autorización notarial de tutor.</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">2. Tipos de Sorteos</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/30 rounded-xl">
                    <Badge className="mb-2">Sorteos Gratis</Badge>
                    <p className="text-sm text-muted-foreground">
                      Disponibles para todos los usuarios registrados. 
                      Participación automática con cuenta activa.
                    </p>
                  </div>
                  <div className="p-4 bg-primary/10 rounded-xl">
                    <Badge variant="secondary" className="mb-2">Sorteos Premium</Badge>
                    <p className="text-sm text-muted-foreground">
                      Exclusivos para suscriptores Premium y VIP. 
                      Mayores premios y mejores probabilidades.
                    </p>
                  </div>
                  <div className="p-4 bg-accent/10 rounded-xl">
                    <Badge variant="outline" className="mb-2 border-accent text-accent">Sorteos VIP</Badge>
                    <p className="text-sm text-muted-foreground">
                      Solo para miembros VIP. Premios exclusivos 
                      como meet & greets y experiencias únicas.
                    </p>
                  </div>
                  <div className="p-4 bg-muted/30 rounded-xl">
                    <Badge variant="outline" className="mb-2">Sorteos Especiales</Badge>
                    <p className="text-sm text-muted-foreground">
                      Eventos temáticos (comebacks, aniversarios). 
                      Reglas específicas anunciadas por evento.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">3. Mecánica de Participación</h2>
                <div className="space-y-4 text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">1</span>
                    <p>Inicia sesión en tu cuenta K-Suerte verificada.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">2</span>
                    <p>Navega a la sección de sorteos activos.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">3</span>
                    <p>Selecciona el sorteo de tu interés y haz clic en "Participar".</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">4</span>
                    <p>Completa cualquier requisito adicional (encuesta, compartir en redes, etc.).</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">5</span>
                    <p>Recibe tu número de participación confirmado por email.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Gift className="w-5 h-5 text-accent" />
                  4. Selección de Ganadores
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Los ganadores se seleccionan mediante algoritmo aleatorio certificado 
                    (Random.org) supervisado por notario público.
                  </p>
                  <ul className="space-y-2">
                    <li>• El sorteo se realiza en la fecha y hora indicadas en la publicación.</li>
                    <li>• Los resultados se publican en la web y redes sociales oficiales.</li>
                    <li>• Los ganadores son notificados por email y llamada telefónica.</li>
                    <li>• Se otorga un plazo de 72 horas para confirmar la aceptación del premio.</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">5. Entrega de Premios</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Premios físicos:</strong> Envío a domicilio sin costo en Lima. Provincias asumen flete.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Entradas/Tickets:</strong> Entrega digital al correo registrado o recojo en punto físico.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Experiencias:</strong> Coordinación directa con el equipo K-Suerte.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Plazo de entrega:</strong> Máximo 15 días hábiles tras confirmación.</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  6. Descalificación
                </h2>
                <p className="text-muted-foreground mb-4">
                  Serán descalificados los participantes que:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="text-destructive/80">✗ Utilicen múltiples cuentas o identidades falsas</li>
                  <li className="text-destructive/80">✗ Empleen bots, scripts o herramientas automatizadas</li>
                  <li className="text-destructive/80">✗ Proporcionen datos de contacto inválidos o falsos</li>
                  <li className="text-destructive/80">✗ Incumplan los Términos y Condiciones generales</li>
                  <li className="text-destructive/80">✗ No confirmen aceptación del premio en el plazo establecido</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">7. Publicidad y Uso de Imagen</h2>
                <p className="text-muted-foreground">
                  Al participar, los ganadores autorizan a K-Suerte a utilizar su nombre, 
                  ciudad y foto (si la proporcionan) para fines promocionales en nuestras 
                  plataformas. Si el ganador desea mantener su privacidad, puede solicitar 
                  anonimato parcial (solo iniciales y ciudad).
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">8. Responsabilidad</h2>
                <p className="text-muted-foreground">
                  K-Suerte no se hace responsable por premios no reclamados, direcciones 
                  incorrectas proporcionadas por el usuario, o circunstancias de fuerza mayor 
                  que impidan la entrega. En caso de cancelación de un evento/sorteo por causas 
                  ajenas, se ofrecerá compensación equivalente.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">9. Contacto y Reclamos</h2>
                <div className="space-y-2 text-muted-foreground">
                  <p>Para consultas o reclamos sobre sorteos:</p>
                  <p><strong className="text-foreground">Email:</strong> sorteos@ksuerte.pe</p>
                  <p><strong className="text-foreground">WhatsApp:</strong> +51 999 123 456</p>
                  <p><strong className="text-foreground">Horario:</strong> Lunes a Viernes, 9am - 6pm</p>
                </div>
              </CardContent>
            </Card>

            {/* Footer CTA */}
            <div className="text-center py-8 border-t">
              <p className="text-muted-foreground mb-4">
                ¿Listo para participar?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="ksuerte" asChild>
                  <Link to="/eventos">
                    <Trophy className="w-4 h-4 mr-2" />
                    Ver Sorteos Activos
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <a href="mailto:sorteos@ksuerte.pe">Contactar Soporte</a>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Reglamento;
