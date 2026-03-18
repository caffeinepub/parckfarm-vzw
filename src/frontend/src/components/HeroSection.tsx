import { Button } from "@/components/ui/button";
import { ArrowDown, Leaf } from "lucide-react";
import { motion } from "motion/react";
import { useLang } from "../context/LanguageContext";

export default function HeroSection() {
  const { t } = useLang();

  const scrollToPackages = () => {
    document
      .querySelector("#pakketten")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-forest-dark">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/parckfarm-hero-bg.dim_1920x1080.jpg')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-forest-dark/70" />

      {/* Animated organic blobs */}
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-primary/20 animate-blob-morph blur-3xl" />
      <div
        className="absolute bottom-1/4 -left-24 w-80 h-80 bg-gold/15 blur-3xl"
        style={{ animation: "blob-morph 12s ease-in-out infinite reverse" }}
      />
      <div className="absolute top-10 left-1/3 w-48 h-48 bg-primary/10 blob-shape blur-2xl animate-float" />

      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.78 0.16 75) 1px, transparent 1px), linear-gradient(90deg, oklch(0.78 0.16 75) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-4xl">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 border border-gold/30 mb-8"
          >
            <Leaf className="h-4 w-4 text-gold" />
            <span className="text-gold text-sm font-semibold tracking-wide uppercase">
              Parckfarm VZW • Brussel
            </span>
          </motion.div>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.05] mb-6"
          >
            {t("hero.title")}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="text-lg sm:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl"
          >
            {t("hero.subtitle")}
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              size="lg"
              data-ocid="hero.cta.primary_button"
              onClick={scrollToPackages}
              className="bg-gold hover:bg-gold-dark text-forest-dark font-bold text-base px-8 py-4 rounded-full shadow-gold transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              {t("hero.cta")}
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8 }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-1.5"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
