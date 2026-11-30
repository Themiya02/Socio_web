import { useState } from "react";
import TopBanner from "../../components/layout/TopBanner";
import AuthNavbar from "../../components/layout/AuthNavbar";
import Container from "../../components/common/Container";
import ShippingHero from "../../components/shipping/ShippingHero";
import ShippingSidebar from "../../components/shipping/ShippingSidebar";
import ShippingContent from "../../components/shipping/ShippingContent";
import ShippingFeedback from "../../components/shipping/ShippingFeedback";
import Footer from "../../components/layout/Footer";

export default function ShippingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("shipping-tiers");

  const handleSelectSection = (sectionId) => {
    setActiveSection(sectionId);

    // Clear active search so the target section is visible before scrolling
    if (searchQuery) {
      setSearchQuery("");
    }

    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50/40 text-slate-900 flex flex-col">
      <TopBanner />
      <AuthNavbar />

      <main className="flex-1 pb-12 sm:pb-16">
        <ShippingHero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <section className="mt-4 sm:mt-6">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <ShippingSidebar
                activeSection={activeSection}
                onSelectSection={handleSelectSection}
              />

              <div className="lg:col-span-8 xl:col-span-9 min-w-0">
                <ShippingContent
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery("")}
                />
                <ShippingFeedback />
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}