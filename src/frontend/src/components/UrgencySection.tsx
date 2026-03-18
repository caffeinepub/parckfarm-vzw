import { AlertTriangle, BookOpen, Users } from "lucide-react";
import { motion } from "motion/react";
import { useLang } from "../context/LanguageContext";

const stats = [
  {
    value: "€25.000",
    labelKey: "urgency.stat1.label",
    icon: AlertTriangle,
    color: "text-gold",
    bg: "bg-gold/10",
  },
  {
    value: "1.000+",
    labelKey: "urgency.stat2.label",
    icon: BookOpen,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    value: "~11",
    labelKey: "urgency.stat3.label",
    icon: Users,
    color: "text-forest-mid",
    bg: "bg-forest-mid/10",
  },
];

export default function UrgencySection() {
  const { t } = useLang();

  return (
    <section
      id="urgentie"
      className="py-24 bg-cream-dark relative overflow-hidden"
    >
      {/* Decorative blob */}
      <div className="absolute -top-20 right-0 w-72 h-72 bg-primary/8 blob-shape-2 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-10 bg-gold" />
              <span className="text-gold text-sm font-bold uppercase tracking-widest">
                Urgence / Urgentie
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              {t("urgency.title")}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("urgency.body")}
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.labelKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * i, duration: 0.5 }}
                className="flex items-center gap-5 p-5 bg-card rounded-2xl shadow-nature border border-border"
              >
                <div className={`p-3 rounded-xl ${stat.bg}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p
                    className={`font-display text-3xl font-bold ${stat.color}`}
                  >
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground font-medium">
                    {t(stat.labelKey)}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
