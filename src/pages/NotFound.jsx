import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function NotFound() {
  useDocumentTitle("Page introuvable");
  return (<>
    <PageHero crumb="404" title="Page introuvable" text="Cette page n’existe pas ou a été déplacée." />
    <section><div className="w row">
      <Link to="/" className="btn navy">Retour à l’accueil</Link>
      <Link to="/secteurs" className="btn ghost dkb">Voir nos secteurs</Link>
    </div></section>
  </>);
}
