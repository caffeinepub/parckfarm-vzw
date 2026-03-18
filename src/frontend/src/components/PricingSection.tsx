import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import { motion } from "motion/react";
import { Package } from "../backend";
import { useLang } from "../context/LanguageContext";

const packages = [
  {
    id: Package.bronze,
    ocid: "packages.bronze.button",
    price: "€800",
    color: "text-amber-600",
    borderColor: "border-amber-200",
    bgAccent: "bg-amber-50",
    featKeys: [
      "packages.bronze.feat1",
      "packages.bronze.feat2",
      "packages.bronze.feat3",
      "packages.bronze.feat4",
    ],
    popular: false,
  },
  {
    id: Package.silver,
    ocid: "packages.silver.button",
    price: "€1.600",
    color: "text-primary",
    borderColor: "border-primary",
    bgAccent: "bg-primary/5",
    featKeys: [
      "packages.silver.feat1",
      "packages.silver.feat2",
      "packages.silver.feat3",
    ],
    popular: true,
  },
  {
    id: Package.gold,
    ocid: "packages.gold.button",
    price: "€4.000",
    color: "text-gold-dark",
    borderColor: "border-gold/50",
    bgAccent: "bg-gold/5",
    featKeys: [
      "packages.gold.feat1",
      "packages.gold.feat2",
      "packages.gold.feat3",
    ],
    popular: false,
  },
];

interface PricingSectionProps {
  onSelectPackage: (pkg: Package) => void;
}

export default function PricingSection({
  onSelectPackage,
}: PricingSectionProps) {
  const { t } = useLang();

  return (
    <section
      id="pakketten"
      className="py-24 bg-cream-dark relative overflow-hidden"
    >
      <div className="absolute -top-32 right-0 w-80 h-80 bg-gold/8 blob-shape blur-3xl" />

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
            <span className="text-gold-dark text-sm font-bold uppercase tracking-widest">
              Pakketten / Forfaits / Packages
            </span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t("packages.title")}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t("packages.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 * i, duration: 0.6 }}
              className={`relative bg-card rounded-3xl border-2 ${
                pkg.popular
                  ? "border-primary shadow-nature-lg scale-105"
                  : `${pkg.borderColor} shadow-nature`
              } p-8 flex flex-col`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-nature">
                    <Star className="h-3 w-3 fill-current" />
                    {t("packages.popular")}
                  </span>
                </div>
              )}

              <div
                className={`${pkg.bgAccent} rounded-2xl p-4 mb-6 text-center`}
              >
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">
                  {t(`packages.${pkg.id}.name`)}
                </p>
                <p className={`font-display text-4xl font-bold ${pkg.color}`}>
                  {pkg.price}
                </p>
              </div>

              <ul className="flex flex-col gap-3 mb-8 flex-grow">
                {pkg.featKeys.map((key) => (
                  <li key={key} className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <span className="text-foreground text-sm leading-relaxed">
                      {t(key)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Three CTA buttons */}
              <div className="flex flex-col gap-2">
                <Button
                  data-ocid={`${pkg.ocid}.urgent`}
                  onClick={() => onSelectPackage(pkg.id)}
                  className="w-full rounded-full font-semibold bg-primary hover:bg-forest-mid text-white shadow-nature hover:scale-105 transition-all duration-300 text-xs py-2"
                >
                  {t("packages.cta.urgent")}
                </Button>
                <Button
                  data-ocid={`${pkg.ocid}.future`}
                  onClick={() => onSelectPackage(pkg.id)}
                  variant="outline"
                  className="w-full rounded-full font-semibold border-primary text-primary hover:bg-primary/5 text-xs py-2"
                >
                  {t("packages.cta.future")}
                </Button>
                <Button
                  data-ocid={`${pkg.ocid}.invoice`}
                  onClick={() => onSelectPackage(pkg.id)}
                  variant="ghost"
                  className="w-full rounded-full font-medium text-muted-foreground hover:text-primary text-xs py-2"
                >
                  {t("packages.cta.invoice")}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
