import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { motion } from "motion/react";
import { useLang } from "../context/LanguageContext";

export default function VoortgangSection() {
  const { t } = useLang();

  const scrollToPakketten = () => {
    const el = document.getElementById("pakketten");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute -bottom-20 right-0 w-72 h-72 bg-primary/8 blob-shape blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-10 bg-primary" />
            <span className="text-primary text-sm font-bold uppercase tracking-widest">
              {t("voortgang.label")}
            </span>
            <div className="h-px w-10 bg-primary" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {t("voortgang.title")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("voortgang.body")}
          </p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-10"
        >
          <div className="bg-card rounded-3xl border border-border shadow-nature p-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-muted-foreground">
                € 0
              </span>
              <span className="text-sm font-bold text-primary">
                {t("voortgang.percent")}
              </span>
              <span className="text-sm font-semibold text-muted-foreground">
                {t("voortgang.total")}
              </span>
            </div>
            <Progress
              value={50}
              className="h-6 rounded-full bg-primary/10 [&>div]:bg-primary [&>div]:rounded-full"
            />
            <div className="mt-4 text-center">
              <p className="text-sm text-muted-foreground">
                <span className="font-bold text-primary text-lg">€ 25.000</span>{" "}
                {t("voortgang.remaining")}
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            data-ocid="voortgang.primary_button"
            onClick={scrollToPakketten}
            className="bg-primary hover:bg-forest-mid text-white rounded-full px-8 py-3 font-semibold shadow-nature hover:scale-105 transition-all duration-300"
          >
            {t("voortgang.cta1")}
          </Button>
          <Button
            data-ocid="voortgang.secondary_button"
            onClick={scrollToPakketten}
            variant="outline"
            className="border-primary text-primary hover:bg-primary/5 rounded-full px-8 py-3 font-semibold"
          >
            {t("voortgang.cta2")}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
