import Head from "../Head.jsx";
import Img from "../Img.jsx";
import { partners } from "../../data.js";

/* Défilement infini : la liste est doublée, la 2e copie est masquée aux lecteurs d'écran */
export default function PartnersMarquee() {
  return (
    <section id="partenaires" className="alt"><div className="w">
      <Head k="Nos partenaires" title="Ils nous font confiance" />
      <div className="marq">
        <div className="marq-track">
          {[0, 1].map((copy) => partners.map((p) => (
            <div className="marq-item" key={`${copy}-${p.name}`} aria-hidden={copy === 1}>
              <Img name={p.image} ratio="3/2" alt={copy ? "" : p.name} className="logo" />
            </div>
          )))}
        </div>
      </div>
    </div></section>
  );
}
