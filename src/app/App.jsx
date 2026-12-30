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
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
function updateMeta(attribute, key, content) {
  let element = document.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.setAttribute("content", content);
}
function updateLink(rel, href) {
  let element = document.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.append(element);
  }
  element.setAttribute("href", href);
}
function removeLink(rel) {
  document.querySelector(`link[rel="${rel}"]`)?.remove();
}
function PageMetadata() {
  const { pathname } = useLocation();
  const { text } = useLanguage();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const route =
    {
      "/": "home",
      "/services": "services",
      "/expertise": "expertise",
      "/facilities": "facilities",
      "/about": "about",
      "/contact": "contact",
    }[normalizedPath] ?? "notFound";
  const [title, description] = text.seo[route];

  useEffect(() => {
    document.title = title;
    const pageUrl = new URL(normalizedPath, window.location.origin).href;
    const socialImage = new URL(
      "/images/factory-01.jpg",
      window.location.origin,
    ).href;
    const isNotFound = route === "notFound";

    updateMeta("name", "description", description);
    updateMeta(
      "name",
      "robots",
      isNotFound ? "noindex, follow" : "index, follow",
    );
    updateMeta("property", "og:title", title);
    updateMeta("property", "og:description", description);
    updateMeta("property", "og:locale", text.seo.locale);
    updateMeta("property", "og:url", pageUrl);
    updateMeta("property", "og:image", socialImage);
    updateMeta("property", "og:image:alt", text.homeImageAlt[0]);
    updateMeta("name", "twitter:title", title);
    updateMeta("name", "twitter:description", description);
    updateMeta("name", "twitter:image", socialImage);
    updateMeta("name", "twitter:image:alt", text.homeImageAlt[0]);

    if (isNotFound) {
      removeLink("canonical");
    } else {
      updateLink("canonical", pageUrl);
    }
  }, [description, normalizedPath, route, text, title]);

  return null;
}
function NotFound() {
  const { text } = useLanguage();
  return (
    <section className="content-wrap flex min-h-[70vh] flex-col justify-center py-32">
      <span className="font-editorial text-8xl text-accent">404</span>
      <h1 className="mt-5 text-5xl">{text.accessibility.notFoundTitle}</h1>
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
      <PageMetadata />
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
