import { Link } from "react-router-dom";
import ContactRows from "../components/ContactRows.jsx";
import { Icons } from "../components/Icon.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import CTA from "../components/CTA.jsx";
import Head from "../components/Head.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { contact } from "../data.js";

export default function Contact() {
  useDocumentTitle("Contact");
  return (<>
    <PageHero crumb="Contact" title="Contactez-nous" text="Notre support est disponible pour vous aider 24h/24, 7j/7." />
    <section><div className="w ct">
      <Reveal variant="left">
        <Head k="Nos coordonnées" title="Où et quand nous joindre" />
        <ContactRows />
        <Link to="/devis" className="btn navy" style={{ marginTop: 26 }}>Demander un devis <Icons.ArrowRight size={18} /></Link>
      </Reveal>
      <Reveal variant="right">
        <iframe className="map big" title="Plan d’accès SEGI" src={contact.mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </Reveal>
    </div></section>
    <CTA to="/devis" title="Vous avez un projet ?" text="Décrivez-le dans notre formulaire de devis, gratuit et sans engagement." label="Demander un devis" />
  </>);
}