import { Menu, X } from "lucide-react";
import { useState } from "react";
import type { Lang } from "../context/LanguageContext";
import { useLang } from "../context/LanguageContext";

const navLinks = [
  { key: "nav.urgency", href: "#urgentie" },
  { key: "nav.aanpak", href: "#aanpak" },
  { key: "nav.ervaringen", href: "#ervaringen" },
  { key: "nav.impact", href: "#impact" },
  { key: "nav.esg", href: "#esg" },
  { key: "nav.packages", href: "#pakketten" },
  { key: "nav.contact", href: "#contact" },
];

const langOptions: { code: Lang; label: string }[] = [
  { code: "nl", label: "NL" },
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
];

interface NavbarProps {
  onAdminClick?: () => void;
}

export default function Navbar({ onAdminClick }: NavbarProps) {
  const { lang, setLang, t } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="/"
            data-ocid="nav.link"
            className="flex items-center gap-2 flex-shrink-0"
          >
            <span className="font-bold text-forest-dark text-lg tracking-wide">
              Parckfarm VZW
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                data-ocid="nav.link"
                className="px-3 py-2 text-gray-700 hover:text-forest-dark text-sm font-medium transition-colors rounded-lg hover:bg-forest-dark/5"
              >
                {t(link.key)}
              </a>
            ))}
          </nav>

          {/* Language switcher + admin */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-gray-100 rounded-full p-1">
              {langOptions.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  data-ocid="nav.toggle"
                  className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${
                    lang === opt.code
                      ? "bg-forest-dark text-white"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {onAdminClick && (
              <button
                type="button"
                onClick={onAdminClick}
                data-ocid="nav.link"
                className="hidden md:flex items-center px-3 py-1.5 text-xs text-gray-400 hover:text-gray-600 transition-colors"
                title="Admin"
              >
                ⚙
              </button>
            )}
            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden p-2 text-gray-700 hover:text-forest-dark"
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-gray-700 hover:text-forest-dark text-sm font-medium transition-colors"
              >
                {t(link.key)}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
