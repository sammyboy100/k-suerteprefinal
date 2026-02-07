import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Qué es K-Suerte?",
    answer:
      "K-Suerte es la plataforma líder de sorteos para fans del K-pop en Perú. Ofrecemos sorteos exclusivos de entradas a conciertos, merchandising oficial, y experiencias únicas como meet & greets con tus artistas favoritos.",
  },
  {
    question: "¿Cómo funcionan los sorteos?",
    answer:
      "Cada mes realizamos múltiples sorteos dependiendo de tu membresía. Recibes automáticamente tus entradas virtuales y participas en todos los sorteos disponibles para tu nivel. Los ganadores se anuncian por correo y en nuestras redes sociales.",
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer:
      "Aceptamos Yape, Plin, transferencias bancarias (BCP, Interbank, BBVA), y PayPal para pagos internacionales. El pago se realiza mensualmente y puedes cancelar en cualquier momento.",
  },
  {
    question: "¿Cómo reclamo mi premio?",
    answer:
      "Si ganas un sorteo, recibirás un correo con las instrucciones detalladas. Para premios físicos, coordinamos el envío a cualquier parte del Perú sin costo adicional. Para entradas digitales, te las enviamos directamente.",
  },
  {
    question: "¿Puedo cambiar mi membresía?",
    answer:
      "¡Sí! Puedes subir o bajar tu nivel de membresía en cualquier momento. Los cambios se aplican en tu próximo ciclo de facturación. Si subes de nivel, recibes inmediatamente los beneficios adicionales.",
  },
];

export const FAQSection = () => {
  return (
    <section id="faq" className="py-24 bg-muted/50">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-space font-black mb-4">
            PREGUNTAS <span className="text-gradient-primary">FRECUENTES</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Todo lo que necesitas saber sobre K-Suerte
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-lg transition-shadow"
              >
                <AccordionTrigger className="text-left font-space font-semibold hover:text-primary transition-colors py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};
