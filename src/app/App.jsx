import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { LanguageProvider } from "./LanguageContext.jsx";
import { useLanguage } from "./useLanguage.js";
import SiteHeader from "../components/SiteHeader.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import CallToAction from "../components/CallToAction.jsx";
import HomePage from "../pages/HomePage.jsx";
import ContentPage from "../pages/ContentPage.jsx";
import ContactPage from "../pages/ContactPage.jsx";

function TopReset() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo({ top: 0, behavior: "instant" }), [pathname]);
  return null;
}
function NotFound() {
  const { text } = useLanguage();
  return (
    <section className="content-wrap flex min-h-[70vh] flex-col justify-center py-32">
      <span className="font-editorial text-8xl text-accent">404</span>
      <h1 className="mt-5 text-5xl">{text.nav[0]}</h1>
      <p className="mb-8 mt-2 text-muted">{text.accessibility.notFound}</p>
      <CallToAction />
    </section>
  );
}
function SiteRoutes() {
  const { text } = useLanguage();
  return (
    <>
      <TopReset />
      <a className="skip-link" href="#main-content">
        {text.accessibility.skipToContent}
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route element={<HomePage />} path="/" />
          <Route element={<ContentPage page="services" />} path="/services" />
          <Route element={<ContentPage page="expertise" />} path="/expertise" />
          <Route
            element={<ContentPage page="facilities" />}
            path="/facilities"
          />
          <Route element={<ContentPage page="about" />} path="/about" />
          <Route element={<ContactPage />} path="/contact" />
          <Route element={<NotFound />} path="*" />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}
export default function App() {
  return (
    <LanguageProvider>
      <SiteRoutes />
    </LanguageProvider>
  );
}
