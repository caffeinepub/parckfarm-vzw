import { Droplets, Leaf, Sprout } from "lucide-react";
import { motion } from "motion/react";
import { useLang } from "../context/LanguageContext";

const features = [
  {
    icon: Leaf,
    nl: "Moestuinieren & Wilde Planten",
    fr: "Jardinage & Plantes Sauvages",
  },
  {
    icon: Droplets,
    nl: "Nat in de Regen, Vuil in de Modder",
    fr: "Mouillés sous la Pluie, Sales dans la Boue",
  },
  {
    icon: Sprout,
    nl: "Leren met Seizoenen & Natuur",
    fr: "Apprendre avec les Saisons & la Nature",
  },
];

export default function ApproachSection() {
  const { t, lang } = useLang();

  return (
    <section
      id="aanpak"
      className="py-24 bg-forest-dark relative overflow-hidden"
    >
      {/* organic background blob */}
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary/20 blob-shape blur-3xl" />
      <div className="absolute top-10 right-0 w-72 h-72 bg-gold/10 blob-shape-2 blur-3xl" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Aanpak / Approche
            </span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t("approach.title")}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Main text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-white/80 text-lg leading-relaxed">
              {t("approach.body")}
            </p>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-4"
          >
            {features.map((feat, i) => (
              <motion.div
                key={feat.nl}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i + 0.2, duration: 0.5 }}
                className="flex items-center gap-4 p-4 bg-forest-mid/40 border border-white/10 rounded-2xl backdrop-blur-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <feat.icon className="h-6 w-6 text-gold" />
                </div>
                <p className="text-white font-semibold">
                  {lang === "nl" ? feat.nl : feat.fr}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
