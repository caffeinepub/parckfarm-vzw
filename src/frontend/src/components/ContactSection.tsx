import { Button } from "@/components/ui/button";
import { FileText, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useLang } from "../context/LanguageContext";

export default function ContactSection() {
  const { t } = useLang();

  const emailSubject = encodeURIComponent(
    "Impact Unit Parckfarm VZW — Aanvraag / Demande",
  );
  const invoiceSubject = encodeURIComponent(
    "Koop via factuur / Achat par facture — Parckfarm VZW",
  );

  return (
    <section id="contact" className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/8 blob-shape blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-gold/6 blob-shape-2 blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-10 bg-primary" />
            <span className="text-primary text-sm font-bold uppercase tracking-widest">
              Contact
            </span>
            <div className="h-px w-10 bg-primary" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t("contact.title")}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t("contact.subtitle")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              data-ocid="contact.email.button"
              className="flex-1 bg-primary hover:bg-forest-mid text-white rounded-full font-semibold shadow-nature hover:scale-105 transition-all duration-300 justify-start gap-4 px-6 py-4 h-auto"
            >
              <a href={`mailto:info@parckfarm.be?subject=${emailSubject}`}>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-bold">{t("contact.email.cta")}</p>
                  <p className="text-white/70 text-sm">info@parckfarm.be</p>
                </div>
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              data-ocid="contact.invoice.button"
              className="flex-1 border-2 border-gold text-gold-dark hover:bg-gold/10 rounded-full font-semibold hover:scale-105 transition-all duration-300 justify-start gap-4 px-6 py-4 h-auto"
            >
              <a href={`mailto:info@parckfarm.be?subject=${invoiceSubject}`}>
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="h-5 w-5 text-gold" />
                </div>
                <div className="text-left">
                  <p className="font-bold">{t("contact.invoice.cta")}</p>
                  <p className="text-muted-foreground text-sm">
                    B2B • Facturatie
                  </p>
                </div>
              </a>
            </Button>
          </div>

          {/* Contact info card */}
          <div className="p-6 bg-forest-dark rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-bold text-white text-lg tracking-wide">
                Parckfarm VZW
              </span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <p className="text-white/80">
                📍 Emile Bockstaellaan / Boulevard Bockstael 160
              </p>
              <p className="text-white/80">1020 Laeken, Brussel / Bruxelles</p>
              <p className="text-white/80">📧 info@parckfarm.be</p>
              <p className="text-white/80">📞 0489 02 68 18</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
