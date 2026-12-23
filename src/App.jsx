import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ScrollUI from "./components/ScrollUI.jsx";
// import SectionNav from "./components/SectionNav.jsx";
import Home from "./pages/Home.jsx";

// Les autres pages sont chargées à la demande (code splitting)
const About = lazy(() => import("./pages/About.jsx"));
const Sectors = lazy(() => import("./pages/Sectors.jsx"));
const Sector = lazy(() => import("./pages/Sector.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Devis = lazy(() => import("./pages/Devis.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  const { pathname, state } = useLocation();

  // Retour en haut à chaque page, sauf si on arrive avec une section cible (voir SectionLink / Home)
  useEffect(() => {
    if (!state?.scrollTo) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, state]);

  return (
    <>
      <ScrollUI />
      {/* {pathname === "/" && <SectionNav />} */}
      <Header />
      <main>
        <Suspense fallback={<div className="loading" />}>
          <div key={pathname} className="page">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/secteurs" element={<Sectors />} />
              <Route path="/secteurs/:slug" element={<Sector />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/devis" element={<Devis />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
