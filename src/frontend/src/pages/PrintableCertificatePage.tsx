import { ArrowLeft, Printer } from "lucide-react";
import type { Inquiry } from "../backend";

const packageLabels: Record<string, { nl: string; units: string }> = {
  bronze: { nl: "Impact Unit Brons", units: "1 klas" },
  silver: { nl: "Impact Unit Zilver", units: "3 klassen" },
  gold: { nl: "Impact Partner Goud", units: "10 klassen" },
};

interface PrintableCertificatePageProps {
  inquiry: Inquiry;
  onBack: () => void;
}

export default function PrintableCertificatePage({
  inquiry,
  onBack,
}: PrintableCertificatePageProps) {
  const companyName = inquiry.company ?? inquiry.name;
  const pkg = packageLabels[inquiry.package] ?? {
    nl: inquiry.package,
    units: "",
  };

  return (
    <div className="min-h-screen bg-gray-100 print:bg-white">
      {/* Toolbar - hidden on print */}
      <div className="no-print flex items-center justify-between px-6 py-4 bg-forest-dark text-white">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Terug / Retour
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="flex items-center gap-2 bg-gold/20 hover:bg-gold/30 border border-gold/40 text-gold px-4 py-2 rounded-full text-sm font-semibold transition-colors"
        >
          <Printer className="h-4 w-4" />
          Afdrukken / Imprimer
        </button>
      </div>

      {/* Certificate - A4 landscape */}
      <div className="no-print flex items-center justify-center p-8">
        <div
          className="relative shadow-2xl"
          style={{
            width: "297mm",
            height: "210mm",
            maxWidth: "100%",
          }}
        >
          <CertificateDocument
            companyName={companyName}
            pkg={pkg}
            packageKey={inquiry.package}
          />
        </div>
      </div>

      {/* Print version - shown only when printing */}
      <div
        className="hidden print:block"
        style={{
          width: "297mm",
          height: "210mm",
          position: "relative",
          margin: 0,
        }}
      >
        <CertificateDocument
          companyName={companyName}
          pkg={pkg}
          packageKey={inquiry.package}
        />
      </div>

      <style>{`
        @media print {
          @page {
            size: A4 landscape;
            margin: 0;
          }
          body {
            margin: 0;
            padding: 0;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

function CertificateDocument({
  companyName,
  pkg,
  packageKey,
}: {
  companyName: string;
  pkg: { nl: string; units: string };
  packageKey: string;
}) {
  const year = new Date().getFullYear();
  // packageKey used to determine display tier
  const tierColors: Record<string, string> = {
    bronze: "#b45309",
    silver: "#2d5a27",
    gold: "#8b6914",
  };
  const tierColor = tierColors[packageKey] ?? "#2d5a27";

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}
    >
      {/* Background image */}
      <img
        src="/assets/generated/certificate-background.dim_1123x794.jpg"
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "absolute",
          inset: "20mm 20mm",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          textAlign: "center",
        }}
      >
        {/* Top: Logo */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <img
            src="/assets/uploads/LOGO_PARCKFARM_White_Web-1.png"
            alt="Parckfarm VZW"
            style={{
              height: "36px",
              width: "auto",
              filter: "invert(1) sepia(1) saturate(0.3) brightness(0.3)",
            }}
          />
          <p
            style={{
              fontSize: "9px",
              color: "#7a6250",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Parckfarm VZW – Brussel / Bruxelles
          </p>
        </div>

        {/* Center: Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            flex: 1,
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "60mm",
              height: "1px",
              background:
                "linear-gradient(to right, transparent, #c9a84c, transparent)",
            }}
          />

          <h1
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: "#3b2e22",
              letterSpacing: "0.05em",
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            CERTIFICAAT VAN LOKALE IMPACT
          </h1>
          <h2
            style={{
              fontSize: "13px",
              fontWeight: "normal",
              color: "#7a6250",
              letterSpacing: "0.08em",
              margin: 0,
            }}
          >
            & BIODIVERSITEIT
          </h2>

          <div
            style={{
              width: "40mm",
              height: "1px",
              background:
                "linear-gradient(to right, transparent, #c9a84c, transparent)",
            }}
          />

          <p style={{ fontSize: "11px", color: "#6b5545", margin: 0 }}>
            Hierbij wordt bevestigd dat
          </p>

          <h3
            style={{
              fontSize: "22px",
              fontWeight: "bold",
              color: tierColor,
              margin: 0,
              fontStyle: "italic",
            }}
          >
            {companyName}
          </h3>

          <p
            style={{
              fontSize: "11px",
              color: "#6b5545",
              margin: 0,
              maxWidth: "180mm",
            }}
          >
            een officiële Impact Partner is van Parckfarm VZW voor het
            schooljaar 2025–2026
            <br />
            <em style={{ color: "#8a7060", fontSize: "10px" }}>
              est un Partenaire Impact officiel de Parckfarm VZW pour l’année
              scolaire 2025–2026
            </em>
          </p>

          <div
            style={{
              padding: "6px 20px",
              background: "#fdf3e0",
              border: "1px solid #c9a84c",
              borderRadius: "20px",
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "2px",
            }}
          >
            <span
              style={{ fontSize: "12px", fontWeight: "bold", color: "#8b6914" }}
            >
              {pkg.nl}
            </span>
            <span style={{ fontSize: "9px", color: "#a07830" }}>
              {pkg.units} • schooljaar 2025–2026
            </span>
          </div>
        </div>

        {/* Bottom: Signature & stamp */}
        <div
          style={{
            width: "100%",
            display: "flex",
            gap: "20mm",
            justifyContent: "center",
          }}
        >
          {/* Signature */}
          <div
            style={{
              flex: 1,
              maxWidth: "70mm",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "18mm",
                borderBottom: "1.5px solid #c9a84c",
              }}
            />
            <p
              style={{
                fontSize: "9px",
                color: "#7a6250",
                letterSpacing: "0.05em",
              }}
            >
              Handtekening / Signature
            </p>
            <p style={{ fontSize: "9px", color: "#a09080" }}>
              In naam van Parckfarm VZW
            </p>
          </div>

          {/* Stamp */}
          <div
            style={{
              flex: 1,
              maxWidth: "70mm",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "18mm",
                border: "1.5px dashed #c9a84c",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontSize: "8px",
                  color: "#c9a84c",
                  letterSpacing: "0.05em",
                }}
              >
                STEMPEL
              </span>
            </div>
            <p
              style={{
                fontSize: "9px",
                color: "#7a6250",
                letterSpacing: "0.05em",
              }}
            >
              Stempel / Cachet
            </p>
          </div>
        </div>

        {/* Footer line */}
        <p
          style={{ fontSize: "8px", color: "#a09080", letterSpacing: "0.05em" }}
        >
          Parckfarm VZW | info@parckfarm.be | Emile Bockstaellaan 160, 1020
          Laeken | {year}
        </p>
      </div>
    </div>
  );
}
