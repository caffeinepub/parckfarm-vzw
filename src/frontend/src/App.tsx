import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Package } from "./backend";
import type { Inquiry } from "./backend";
import ApplicationModal from "./components/ApplicationModal";
import ApproachSection from "./components/ApproachSection";
import CertificateSection from "./components/CertificateSection";
import ContactSection from "./components/ContactSection";
import ContinuitySection from "./components/ContinuitySection";
import ESGSection from "./components/ESGSection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import ImpactInCijfersSection from "./components/ImpactInCijfersSection";
import ImpactPaspoortSection from "./components/ImpactPaspoortSection";
import ImpactUnitsSection from "./components/ImpactUnitsSection";
import LocalBusinessSection from "./components/LocalBusinessSection";
import Navbar from "./components/Navbar";
import PricingSection from "./components/PricingSection";
import TestimonialsSection from "./components/TestimonialsSection";
import UrgencySection from "./components/UrgencySection";
import VoortgangSection from "./components/VoortgangSection";
import { LanguageProvider } from "./context/LanguageContext";
import { InternetIdentityProvider } from "./hooks/useInternetIdentity";
import AdminPage from "./pages/AdminPage";
import PrintableCertificatePage from "./pages/PrintableCertificatePage";

const queryClient = new QueryClient();

type Page = "home" | "admin" | "certificate";

function getInitialPage(): Page {
  if (typeof window !== "undefined") {
    if (window.location.hash === "#admin") return "admin";
  }
  return "home";
}

export default function App() {
  const [page, setPage] = useState<Page>(getInitialPage);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [printInquiry, setPrintInquiry] = useState<Inquiry | null>(null);

  const navigateTo = (p: Page) => {
    setPage(p);
    if (p === "admin") {
      window.location.hash = "admin";
    } else if (p === "home") {
      window.location.hash = "";
    }
  };

  if (page === "certificate" && printInquiry) {
    return (
      <QueryClientProvider client={queryClient}>
        <InternetIdentityProvider>
          <LanguageProvider>
            <PrintableCertificatePage
              inquiry={printInquiry}
              onBack={() => navigateTo("admin")}
            />
          </LanguageProvider>
        </InternetIdentityProvider>
      </QueryClientProvider>
    );
  }

  if (page === "admin") {
    return (
      <QueryClientProvider client={queryClient}>
        <InternetIdentityProvider>
          <LanguageProvider>
            <AdminPage
              onPrintCertificate={(inquiry) => {
                setPrintInquiry(inquiry);
                setPage("certificate");
              }}
              onBackToHome={() => navigateTo("home")}
            />
            <Toaster />
          </LanguageProvider>
        </InternetIdentityProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <InternetIdentityProvider>
        <LanguageProvider>
          <div className="min-h-screen">
            <Navbar onAdminClick={() => navigateTo("admin")} />
            <main>
              <HeroSection />
              <UrgencySection />
              <ApproachSection />
              <TestimonialsSection />
              <VoortgangSection />
              <ImpactUnitsSection />
              <ImpactInCijfersSection />
              <ContinuitySection />
              <ESGSection />
              <PricingSection
                onSelectPackage={(pkg) => setSelectedPackage(pkg)}
              />
              <ImpactPaspoortSection />
              <LocalBusinessSection
                onApply={() => setSelectedPackage(Package.bronze)}
              />
              <FAQSection />
              <CertificateSection />
              <ContactSection />
            </main>
            <Footer />
          </div>
          <ApplicationModal
            open={selectedPackage !== null}
            onClose={() => setSelectedPackage(null)}
            preselectedPackage={selectedPackage}
          />
          <Toaster />
        </LanguageProvider>
      </InternetIdentityProvider>
    </QueryClientProvider>
  );
}
