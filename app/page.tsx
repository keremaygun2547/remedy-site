import BuildingScrollScene from "@/components/BuildingScrollScene/BuildingScrollScene";
import AboutSection from "@/components/AboutSection";
import ServicesGrid from "@/components/ServicesGrid";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex-1">
      {/* Faz 1-2-3 — scroll-driven bina sahnesi */}
      <BuildingScrollScene />

      {/* Faz 3 sonrası statik bölümler (şimdilik placeholder) */}
      <AboutSection />
      <ServicesGrid />
      <ContactSection />
      <Footer />
    </main>
  );
}
