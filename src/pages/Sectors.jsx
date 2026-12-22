import { Link } from "react-router-dom";
import Icon, { Icons } from "../components/Icon.jsx";
import Img from "../components/Img.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import CTA from "../components/CTA.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { sectors } from "../data.js";

export default function Sectors() {
  useDocumentTitle("Nos secteurs");
  return (<>
    <PageHero crumb="Nos secteurs" title="Une expertise pour chaque métier" text={`${sectors.length} secteurs d’intervention, une même exigence de précision.`} />
    <section><div className="w grid3">
      {sectors.map((s, i) => (
        <Reveal key={s.slug} delay={(i % 3) * 100}>
          <Link to={`/secteurs/${s.slug}`} className="card pic hov">
            <Img name={s.images[0]} ratio="16/10" alt={s.name} />
            <div className="pad"><div className="ic sm"><Icon name={s.icon} size={20} /></div><h3>{s.name}</h3><p>{s.intro}</p><span className="more">Découvrir <Icons.ArrowRight size={16} /></span></div>
          </Link>
        </Reveal>
      ))}
    </div></section>
    <CTA />
  </>);
}
