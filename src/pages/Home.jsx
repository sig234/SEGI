import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/home/Hero.jsx";
import Stats from "../components/home/Stats.jsx";
import Pillars from "../components/home/Pillars.jsx";
import AboutTeaser from "../components/home/AboutTeaser.jsx";
import ExpertiseShowcase from "../components/home/ExpertiseShowcase.jsx";
import SectorsBand from "../components/home/SectorsBand.jsx";
import Equipment from "../components/home/Equipment.jsx";
import PartnersMarquee from "../components/home/PartnersMarquee.jsx";
import CTA from "../components/CTA.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { scrollToId } from "../utils/scroll.js";

export default function Home() {
  useDocumentTitle();
  // Arrivée depuis un autre page via un lien de section (SectionLink)
  const { state, key } = useLocation();
  useEffect(() => {
    if (!state?.scrollTo) return;
    const t = setTimeout(() => scrollToId(state.scrollTo), 80);
    return () => clearTimeout(t);
  }, [key, state]);

  return (<>
    <Hero />
    <Stats />
    <Pillars />
    <AboutTeaser />
    <ExpertiseShowcase />
    <SectorsBand />
    <Equipment />
    <PartnersMarquee />
    <CTA />
  </>);
}
