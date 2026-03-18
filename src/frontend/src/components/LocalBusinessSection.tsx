import { Button } from "@/components/ui/button";
import { Store } from "lucide-react";
import { motion } from "motion/react";
import { useLang } from "../context/LanguageContext";

interface LocalBusinessSectionProps {
  onApply: () => void;
}

export default function LocalBusinessSection({
  onApply,
}: LocalBusinessSectionProps) {
  const { t } = useLang();

  return (
    <section id="lokaal" className="py-24 bg-amber-50 relative overflow-hidden">
      <div className="absolute -top-16 right-0 w-80 h-80 bg-amber-200/40 blob-shape blur-3xl" />
      <div className="absolute -bottom-16 left-0 w-72 h-72 bg-amber-100/60 blob-shape-2 blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-10 bg-amber-500" />
            <span className="text-amber-700 text-sm font-bold uppercase tracking-widest">
              Lokale Ondernemers / Entrepreneurs Locaux
            </span>
            <div className="h-px w-10 bg-amber-500" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-900 mb-4">
            {t("localbiz.title")}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="bg-white rounded-3xl border-2 border-amber-200 shadow-lg p-8 lg:p-12"
        >
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 rounded-2xl bg-amber-100 border border-amber-200 flex items-center justify-center">
                <Store className="h-8 w-8 text-amber-600" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-amber-900/80 text-lg leading-relaxed mb-8">
                {t("localbiz.body")}
              </p>
              <Button
                data-ocid="localbiz.primary_button"
                onClick={onApply}
                className="bg-amber-600 hover:bg-amber-700 text-white rounded-full font-semibold px-8 py-3 h-auto shadow-md hover:scale-105 transition-all duration-300"
              >
                {t("localbiz.cta")}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
