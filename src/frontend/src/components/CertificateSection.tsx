import { Download, Printer } from "lucide-react";
import { motion } from "motion/react";
import { useLang } from "../context/LanguageContext";

export default function CertificateSection() {
  const { t } = useLang();

  return (
    <section className="py-24 bg-forest-dark relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 60% 50%, oklch(0.78 0.16 75) 0%, transparent 60%)",
        }}
      />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-10 bg-gold" />
              <span className="text-gold text-sm font-bold uppercase tracking-widest">
                {t("cert.subtitle")}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              {t("cert.title")}
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              {t("cert.desc")}
            </p>

            <div className="flex flex-col gap-4 mb-8">
              <div className="flex items-center gap-3 p-4 bg-forest-mid/50 rounded-2xl border border-gold/20">
                <Printer className="h-6 w-6 text-gold flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold text-sm">
                    {t("cert.print.label")}
                  </p>
                  <p className="text-white/50 text-xs">PDF • A4 • 300 DPI</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-forest-mid/50 rounded-2xl border border-white/10">
                <Download className="h-6 w-6 text-white/60 flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold text-sm">
                    {t("cert.sign.label")}
                  </p>
                  <p className="text-white/50 text-xs">
                    {t("cert.manual.note")}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certificate mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40, rotate: 2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gold/20 blur-3xl rounded-3xl" />
            {/* Realistic certificate mockup */}
            <div
              className="relative rounded-2xl overflow-hidden shadow-[0_25px_80px_-15px_oklch(0.78_0.16_75/0.5)] border border-gold/30"
              style={{ aspectRatio: "1.414 / 1" }}
            >
              {/* Background image */}
              <img
                src="/assets/generated/certificate-background.dim_1123x794.jpg"
                alt="Certificate background"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Certificate content overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-between p-6 text-center">
                {/* Logo */}
                <div className="flex flex-col items-center gap-2 pt-2">
                  <img
                    src="/assets/uploads/LOGO_PARCKFARM_White_Web-1.png"
                    alt="Parckfarm"
                    className="h-8 w-auto opacity-90"
                    style={{
                      filter:
                        "invert(1) sepia(1) saturate(0.3) brightness(0.4)",
                    }}
                  />
                </div>

                {/* Title */}
                <div className="flex flex-col items-center gap-1">
                  <h3
                    className="font-display font-bold leading-tight text-center"
                    style={{
                      fontSize: "clamp(0.65rem, 1.8vw, 1rem)",
                      color: "#4a3728",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {t("cert.overlay.title")}
                  </h3>
                  <p
                    style={{
                      fontSize: "clamp(0.5rem, 1.2vw, 0.7rem)",
                      color: "#7a6250",
                    }}
                  >
                    {t("cert.overlay.org")}
                  </p>

                  <div
                    className="my-2 h-px w-32"
                    style={{
                      background:
                        "linear-gradient(to right, transparent, #c9a84c, transparent)",
                    }}
                  />

                  <p
                    style={{
                      fontSize: "clamp(0.45rem, 1vw, 0.6rem)",
                      color: "#6b5545",
                    }}
                  >
                    {t("cert.overlay.confirm")}
                  </p>
                  <p
                    className="font-display font-bold"
                    style={{
                      fontSize: "clamp(0.6rem, 1.5vw, 0.9rem)",
                      color: "#2d5a27",
                    }}
                  >
                    {t("cert.overlay.company")}
                  </p>
                  <p
                    style={{
                      fontSize: "clamp(0.45rem, 1vw, 0.6rem)",
                      color: "#6b5545",
                    }}
                  >
                    {t("cert.overlay.partner")}
                  </p>

                  <div
                    className="mt-1 px-3 py-0.5 rounded-full"
                    style={{
                      background: "#f5e6c8",
                      border: "1px solid #c9a84c",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "clamp(0.45rem, 1vw, 0.6rem)",
                        color: "#8b6914",
                        fontWeight: 700,
                      }}
                    >
                      {t("cert.overlay.unit")}
                    </span>
                  </div>
                </div>

                {/* Signature area */}
                <div className="flex gap-4 w-full px-4 pb-1">
                  <div
                    className="flex-1 flex flex-col items-center gap-1"
                    style={{
                      borderTop: "1px solid #c9a84c",
                      paddingTop: "4px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "clamp(0.4rem, 0.9vw, 0.55rem)",
                        color: "#7a6250",
                      }}
                    >
                      {t("cert.overlay.signature")}
                    </span>
                  </div>
                  <div
                    className="flex-1 flex flex-col items-center gap-1"
                    style={{
                      borderTop: "1px solid #c9a84c",
                      paddingTop: "4px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "clamp(0.4rem, 0.9vw, 0.55rem)",
                        color: "#7a6250",
                      }}
                    >
                      {t("cert.overlay.stamp")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
