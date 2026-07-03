import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import { applyDocumentMeta } from "./lib/seo.js";
import BuilderPage from "./pages/BuilderPage.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";
import ThankYouPage from "./pages/ThankYouPage.jsx";
import { SiteProvider } from "./site-context.jsx";

function RouteEffects({ site }) {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
    applyDocumentMeta(site, location.pathname);
  }, [site, location.pathname]);
  return null;
}

export default function App({ site }) {
  return (
    <SiteProvider site={site}>
      <div className={`site-shell ${site.theme}`}>
        <RouteEffects site={site} />
        <Header />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/menu-builder" element={<BuilderPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </div>
    </SiteProvider>
  );
}
