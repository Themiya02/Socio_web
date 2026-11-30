import { useState } from "react";
import TopBanner from "../../components/layout/TopBanner";
import AuthNavbar from "../../components/layout/AuthNavbar";
import Container from "../../components/common/Container";
import TermsHero from "../../components/terms/TermsHero";
import TermsSidebar from "../../components/terms/TermsSidebar";
import TermsContent from "../../components/terms/TermsContent";
import TermsFeedback from "../../components/terms/TermsFeedback";
import Footer from "../../components/layout/Footer";

export default function TermsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeClause, setActiveClause] = useState("clause-1");

  const handleSelectClause = (clauseId) => {
    setActiveClause(clauseId);

    // Clear active search so the target clause is visible before scrolling
    if (searchQuery) {
      setSearchQuery("");
    }

    setTimeout(() => {
      const target = document.getElementById(clauseId);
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
        <TermsHero searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <section className="mt-6 sm:mt-8">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <TermsSidebar
                activeClause={activeClause}
                onSelectClause={handleSelectClause}
              />

              <div className="lg:col-span-8 xl:col-span-9 min-w-0">
                <TermsContent
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery("")}
                />
                <TermsFeedback />
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}