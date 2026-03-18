import { Award, CreditCard, Package } from "lucide-react";
import { motion } from "motion/react";
import { useLang } from "../context/LanguageContext";

const steps = [
  {
    icon: Package,
    titleKey: "impact.step1.title",
    bodyKey: "impact.step1.body",
    step: "01",
  },
  {
    icon: CreditCard,
    titleKey: "impact.step2.title",
    bodyKey: "impact.step2.body",
    step: "02",
  },
  {
    icon: Award,
    titleKey: "impact.step3.title",
    bodyKey: "impact.step3.body",
    step: "03",
  },
];

export default function ImpactUnitsSection() {
  const { t } = useLang();

  return (
    <section
      id="impact"
      className="py-24 bg-forest-dark relative overflow-hidden"
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, oklch(0.78 0.16 75) 0%, transparent 50%), radial-gradient(circle at 80% 50%, oklch(0.35 0.11 145) 0%, transparent 50%)",
        }}
      />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-10 bg-gold" />
            <span className="text-gold text-sm font-bold uppercase tracking-widest">
              Impact Units
            </span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t("impact.title")}
          </h2>
          <p className="text-white/60 text-lg">{t("impact.subtitle")}</p>
        </motion.div>

        {/* Big price feature */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-forest-mid/50 border border-gold/20 rounded-3xl p-8 lg:p-12 mb-16 text-center backdrop-blur-sm"
        >
          <div className="inline-flex items-baseline gap-2 mb-4">
            <span className="font-display text-6xl lg:text-8xl font-bold text-gold">
              €80
            </span>
            <span className="text-white/60 text-xl">
              {t("impact.per.child")}
            </span>
          </div>
          <p className="text-white/80 text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto">
            {t("impact.body")}
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 * i, duration: 0.6 }}
              className="relative"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-gold/30 to-transparent z-10"
                  style={{
                    width: "calc(100% - 4rem)",
                    left: "calc(50% + 2rem)",
                  }}
                />
              )}
              <div className="text-center p-6">
                <div className="relative inline-flex mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                    <step.icon className="h-7 w-7 text-gold" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gold text-forest-dark text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3">
                  {t(step.titleKey)}
                </h3>
                <p className="text-white/60 leading-relaxed">
                  {t(step.bodyKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
