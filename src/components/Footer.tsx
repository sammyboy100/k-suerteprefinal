import { motion } from "framer-motion";
import { 
  Heart, Instagram, Facebook, MessageCircle, Mail, Phone, 
  Clock, HelpCircle, BookOpen, FileText, Shield, Cookie, Scale 
} from "lucide-react";

const contactInfo = [
  { icon: MessageCircle, text: "Escríbenos a @ksuerteperu", href: "https://instagram.com/ksuerteperu" },
  { icon: Mail, text: "soporte@ksuerte.pe", href: "mailto:soporte@ksuerte.pe" },
];

const legalLinks = [
  { text: "Términos y condiciones", href: "/terminos" },
  { text: "Políticas de privacidad", href: "/privacidad" },
  { text: "Política de cookies", href: "/cookies" },
  { text: "Reglamento de sorteos", href: "/reglamento" },
];

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/ksuerteperu", label: "Instagram" },
  { icon: Facebook, href: "https://facebook.com/ksuerteperu", label: "Facebook" },
  { icon: MessageCircle, href: "https://tiktok.com/@ksuerteperu", label: "TikTok" },
];

export const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer Content */}
      <div className="container px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {/* Brand Section */}
          <div>
            <h3 className="font-space font-bold text-2xl mb-4">
              K-<span className="text-primary">SUERTE</span>
            </h3>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              Redefiniendo la experiencia Hallyu en Perú. Sorteos exclusivos, 
              productos originales y la mejor comunidad K-pop del país.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/10 hover:bg-primary/20 hover:scale-110 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Phone className="w-5 h-5 text-primary" />
              Contáctanos
            </h4>
            <ul className="space-y-3">
              {contactInfo.map((item, index) => (
                <li key={index}>
                  <a 
                    href={item.href}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <item.icon className="w-4 h-4" />
                    {item.text}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                L-V: 9am a 6pm | Sáb: 9am a 2pm
              </li>
              <li>
                <a 
                  href="/faq" 
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <HelpCircle className="w-4 h-4" />
                  ¿Dudas? Revisa Preguntas Frecuentes
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Section */}
          <div>
            <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Scale className="w-5 h-5 text-primary" />
              Información Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <FileText className="w-4 h-4" />
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Book of Claims & Newsletter */}
          <div>
            <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Libro de Reclamaciones
            </h4>
            <a 
              href="/libro-reclamaciones"
              className="block p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 hover:border-primary/50 transition-all group mb-4"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-medium text-sm">Libro de</p>
                  <p className="font-bold text-primary">Reclamaciones</p>
                </div>
              </div>
            </a>
            
            {/* Newsletter Mini Signup */}
            <div className="p-3 rounded-lg bg-gradient-to-br from-accent/10 to-primary/10 border border-accent/20">
              <p className="text-xs text-muted-foreground mb-2">📬 Suscríbete a nuestro newsletter</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="tu@email.com"
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg bg-background/50 border border-border/50 focus:border-primary outline-none"
                />
                <button className="px-3 py-1.5 text-xs font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                  OK
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              © 2026 K-Suerte. Todos los derechos reservados. 
              Hecho con <Heart className="w-4 h-4 text-primary" /> en Perú
            </p>
            <p className="text-xs text-muted-foreground">
              RUC: 20XXXXXXXXX - K-SUERTE S.A.C.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
