import { Brain, Eye, Heart } from "lucide-react";
import { motion } from "motion/react";
import { useLang } from "../context/LanguageContext";

const points = [
  {
    titleKey: "continuity.point1.title",
    bodyKey: "continuity.point1.body",
    icon: Eye,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    titleKey: "continuity.point2.title",
    bodyKey: "continuity.point2.body",
    icon: Heart,
    color: "text-rose-500",
    bg: "bg-rose-50",
  },
  {
    titleKey: "continuity.point3.title",
    bodyKey: "continuity.point3.body",
    icon: Brain,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
];

export default function ContinuitySection() {
  const { t } = useLang();

  return (
    <section className="py-24 bg-forest-dark text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 blob-shape blur-3xl opacity-40" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/10 blob-shape blur-3xl opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Continuïteit
            </span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t("continuity.title")}
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            {t("continuity.body")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Frequency explanation */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white/5 rounded-3xl p-8 border border-white/10"
          >
            <p className="text-white/80 leading-relaxed text-base">
              {t("continuity.freq")}
            </p>
          </motion.div>

          {/* Feature points */}
          <div className="flex flex-col gap-6">
            {points.map((point, i) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={point.titleKey}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.6 }}
                  className="flex items-start gap-5"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl ${point.bg} flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className={`h-6 w-6 ${point.color}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-lg mb-1">
                      {t(point.titleKey)}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {t(point.bodyKey)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
