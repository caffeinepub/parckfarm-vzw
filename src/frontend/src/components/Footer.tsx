import { Heart } from "lucide-react";
import { useLang } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="bg-forest-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Logo & legal */}
          <div>
            <span className="font-bold text-white text-lg tracking-wide">
              Parckfarm VZW
            </span>
            <p className="text-white/50 text-sm leading-relaxed mt-4">
              {t("footer.legal")}
            </p>
            <p className="text-white/40 text-sm mt-1">{t("footer.address")}</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-sm">
              <a
                href="mailto:info@parckfarm.be"
                className="flex items-center gap-2 text-white/60 hover:text-gold transition-colors"
              >
                ✉ info@parckfarm.be
              </a>
              <p className="text-white/60">☎ 0489 02 68 18</p>
              <p className="text-white/50">{t("footer.address")}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {year} vzw Parckfarm / asbl Parckfarm
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-white/30 hover:text-white/60 text-xs transition-colors"
          >
            Built with{" "}
            <Heart className="h-3 w-3 text-red-400/60" fill="currentColor" />{" "}
            using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
