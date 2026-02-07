import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Cookie, Calendar, Settings, BarChart3, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Cookies = () => {
  const lastUpdated = "5 de febrero de 2026";

  const cookieTypes = [
    {
      name: "Esenciales",
      description: "Necesarias para el funcionamiento básico del sitio",
      required: true,
      examples: ["Sesión de usuario", "Preferencias de idioma", "Token de seguridad"],
    },
    {
      name: "Analíticas",
      description: "Nos ayudan a entender cómo usas el sitio",
      required: false,
      examples: ["Google Analytics", "Métricas de navegación", "Páginas visitadas"],
    },
    {
      name: "Marketing",
      description: "Para mostrarte contenido relevante",
      required: false,
      examples: ["Preferencias de sorteos", "Historial de visitas", "Campañas"],
    },
  ];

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
              <Cookie className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold font-space mb-4">
              Política de <span className="text-gradient-primary">Cookies</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Usamos cookies para mejorar tu experiencia. Aquí explicamos qué son, 
              cómo las usamos y cómo puedes controlarlas.
            </p>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">¿Qué son las cookies?</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo 
                  cuando visitas un sitio web. Nos permiten recordar tus preferencias, mantener 
                  tu sesión activa y entender cómo interactúas con K-Suerte.
                </p>
              </CardContent>
            </Card>

            {/* Cookie Types */}
            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-6">Tipos de Cookies que Usamos</h2>
                <div className="space-y-6">
                  {cookieTypes.map((type, index) => (
                    <div key={index} className="p-4 bg-muted/30 rounded-xl">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          {index === 0 ? (
                            <Shield className="w-5 h-5 text-primary" />
                          ) : index === 1 ? (
                            <BarChart3 className="w-5 h-5 text-accent" />
                          ) : (
                            <Settings className="w-5 h-5 text-muted-foreground" />
                          )}
                          <h3 className="font-semibold">{type.name}</h3>
                        </div>
                        <Badge variant={type.required ? "default" : "outline"}>
                          {type.required ? "Requeridas" : "Opcionales"}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-sm mb-3">{type.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {type.examples.map((example, i) => (
                          <span key={i} className="text-xs px-2 py-1 bg-background rounded-full text-muted-foreground">
                            {example}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">Cookies de Terceros</h2>
                <p className="text-muted-foreground mb-4">
                  Algunos servicios externos pueden establecer sus propias cookies:
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Google Analytics:</strong> Para análisis de tráfico y comportamiento</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Pasarelas de pago:</strong> Para procesar transacciones de forma segura</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span><strong className="text-foreground">Redes sociales:</strong> Si compartes contenido en redes</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">Cómo Gestionar las Cookies</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Puedes controlar las cookies de varias formas:
                  </p>
                  <div className="space-y-3">
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <strong className="text-foreground">En tu navegador:</strong> Configura las opciones de privacidad 
                      para bloquear o eliminar cookies. Cada navegador tiene su propia configuración.
                    </div>
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <strong className="text-foreground">Cookies específicas:</strong> Puedes optar por no recibir 
                      cookies analíticas visitando las páginas de exclusión de Google Analytics.
                    </div>
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <strong className="text-foreground">En K-Suerte:</strong> Respetamos la señal "Do Not Track" 
                      de tu navegador.
                    </div>
                  </div>
                  <p className="text-sm">
                    <strong className="text-foreground">Nota:</strong> Bloquear cookies esenciales puede afectar 
                    el funcionamiento del sitio.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">Duración de las Cookies</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 font-semibold">Tipo</th>
                        <th className="text-left py-3 font-semibold">Duración</th>
                      </tr>
                    </thead>
                    <tbody className="text-muted-foreground">
                      <tr className="border-b">
                        <td className="py-3">Sesión</td>
                        <td className="py-3">Se eliminan al cerrar el navegador</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3">Persistentes</td>
                        <td className="py-3">Hasta 1 año o hasta que las elimines</td>
                      </tr>
                      <tr>
                        <td className="py-3">Analíticas</td>
                        <td className="py-3">Hasta 2 años</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl font-bold mb-4">Cambios en esta Política</h2>
                <p className="text-muted-foreground">
                  Podemos actualizar esta política de cookies periódicamente. Te notificaremos 
                  sobre cambios significativos mediante un aviso en el sitio. Te recomendamos 
                  revisar esta página regularmente.
                </p>
              </CardContent>
            </Card>

            {/* Footer */}
            <div className="text-center py-8 border-t">
              <p className="text-muted-foreground mb-4">
                ¿Tienes preguntas sobre las cookies?
              </p>
              <Button variant="outline" asChild>
                <a href="mailto:privacidad@ksuerte.pe">Contactarnos</a>
              </Button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Cookies;
