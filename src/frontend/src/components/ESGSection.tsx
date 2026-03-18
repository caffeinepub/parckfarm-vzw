import { FileCheck2, MapPin, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useLang } from "../context/LanguageContext";

const benefits = [
  {
    icon: FileCheck2,
    titleKey: "esg.csrd.title",
    bodyKey: "esg.csrd.body",
    badge: "CSRD 2025",
  },
  {
    icon: Zap,
    titleKey: "esg.green.title",
    bodyKey: "esg.green.body",
    badge: "Digitaal certificaat",
  },
  {
    icon: MapPin,
    titleKey: "esg.local.title",
    bodyKey: "esg.local.body",
    badge: "Bruxelles / Brussel",
  },
];

export default function ESGSection() {
  const { t } = useLang();

  return (
    <section id="esg" className="py-24 bg-cream relative overflow-hidden">
      {/* Large decorative blob */}
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary/8 blob-shape-3 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              ESG & Business
            </span>
            <div className="h-px w-10 bg-primary" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t("esg.title")}
          </h2>
          <p className="text-muted-foreground text-lg">{t("esg.subtitle")}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((b, i) => (
            <motion.div
              key={b.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 * i, duration: 0.6 }}
              className="group bg-card border border-border rounded-3xl p-8 hover:shadow-nature-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <b.icon className="h-7 w-7 text-primary" />
                </div>
                <span className="text-xs font-bold text-gold bg-gold/10 border border-gold/20 px-3 py-1 rounded-full">
                  {b.badge}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {t(b.titleKey)}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t(b.bodyKey)}
              </p>

              {/* Bottom accent line */}
              <div className="mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-primary to-gold rounded-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
