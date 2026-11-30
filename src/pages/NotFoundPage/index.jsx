import TopBanner from "../../components/layout/TopBanner";
import AuthNavbar from "../../components/layout/AuthNavbar";
import NotFoundHero from "../../components/notfound/NotFoundHero";
import Footer from "../../components/layout/Footer";

export default function NotFoundPage() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-slate-900">
      <TopBanner />
      <AuthNavbar />

      <main className="flex-1 flex flex-col">
        <NotFoundHero />
      </main>

      <Footer />
    </div>
  );
}