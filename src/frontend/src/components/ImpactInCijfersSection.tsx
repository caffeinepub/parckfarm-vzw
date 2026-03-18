import { Calendar, Coffee, Leaf, Repeat } from "lucide-react";
import { motion } from "motion/react";
import { useLang } from "../context/LanguageContext";

const stats = [
  {
    key: "cijfers.stat1",
    icon: Calendar,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    key: "cijfers.stat2",
    icon: Repeat,
    color: "text-forest-mid",
    bg: "bg-forest-mid/10",
  },
  {
    key: "cijfers.stat3",
    icon: Coffee,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

export default function ImpactInCijfersSection() {
  const { t } = useLang();

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-10 bg-primary" />
            <span className="text-primary text-sm font-bold uppercase tracking-widest">
              Impact
            </span>
            <div className="h-px w-10 bg-primary" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t("cijfers.title")}
          </h2>
          <p className="text-xl text-primary font-semibold mb-4">
            {t("cijfers.subtitle")}
          </p>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            {t("cijfers.body")}
          </p>
        </motion.div>

        {/* Stat cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            const text = t(stat.key);
            const colonIdx = text.indexOf(":");
            const title = colonIdx !== -1 ? text.slice(0, colonIdx) : text;
            const body = colonIdx !== -1 ? text.slice(colonIdx + 1).trim() : "";
            return (
              <motion.div
                key={stat.key}
                data-ocid={`cijfers.item.${i + 1}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.6 }}
                className="bg-card rounded-3xl border border-border shadow-nature p-8"
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center mb-5`}
                >
                  <Icon className={`h-7 w-7 ${stat.color}`} />
                </div>
                <p
                  className={`font-display text-lg font-bold ${stat.color} mb-2`}
                >
                  {title}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {body}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Coffee comparison visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-6 mb-10 bg-amber-50 rounded-3xl p-8 border border-amber-100"
        >
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center">
              <Coffee className="h-8 w-8 text-amber-600" />
            </div>
            <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide">
              € 4,30
            </span>
          </div>
          <div className="text-3xl font-bold text-amber-500">=</div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
              <Leaf className="h-8 w-8 text-primary" />
            </div>
            <span className="text-xs font-semibold text-primary uppercase tracking-wide">
              1 sessie
            </span>
          </div>
          <p className="text-center font-semibold text-foreground max-w-xs ml-4">
            {t("cijfers.coffee")}
          </p>
        </motion.div>

        {/* Promise box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-primary/5 border-l-4 border-primary rounded-2xl p-8 max-w-4xl mx-auto"
        >
          <p className="text-foreground leading-relaxed font-medium italic">
            {t("cijfers.promise")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
