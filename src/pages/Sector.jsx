import { Link, useParams } from "react-router-dom";
import Head from "../components/Head.jsx";
import Icon, { Icons } from "../components/Icon.jsx";
import Img from "../components/Img.jsx";
import PageHero from "../components/PageHero.jsx";
import SectorNav from "../components/SectorNav.jsx";
import Reveal from "../components/Reveal.jsx";
import CTA from "../components/CTA.jsx";
import NotFound from "./NotFound.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { sectors } from "../data.js";

export default function Sector() {
  const { slug } = useParams();
  const i = sectors.findIndex((x) => x.slug === slug);
  const s = sectors[i];
  useDocumentTitle(s?.name);
  if (!s) return <NotFound />;

  const prev = sectors[(i - 1 + sectors.length) % sectors.length];
  const next = sectors[(i + 1) % sectors.length];
  const list = (
    <ul className={`list ${s.side ? "" : "cols"}`}>
      {s.services.map((x, k) => {
        const [t, d] = Array.isArray(x) ? x : [x];
        return <Reveal as="li" key={t} delay={(k % 4) * 80}><Icons.Check size={18} /><div><b>{t}</b>{d && <span>{d}</span>}</div></Reveal>;
      })}
    </ul>
  );

  return (<>
    <PageHero crumb={<><Link to="/secteurs">Nos secteurs</Link> / {s.name}</>} title={s.name} text={s.intro} />
    <SectorNav />

    <section><div className={s.side ? "w g2 top" : "w"}>
      <div><Head k="Nos services" title="Ce que nous faisons pour vous" />{list}</div>
      {s.side && <Reveal variant="right" className="stick"><Img name={s.side} ratio="4/5" alt={s.name} /></Reveal>}
    </div></section>

    <section className="alt"><div className="w">
      <Head k="En images" title={s.name} />
      <div className="mosaic">
        {s.images.map((n, k) => <Reveal key={n} delay={k * 100} variant="zoom"><Img name={n} ratio="4/3" alt={`${s.name} ${k + 1}`} /></Reveal>)}
      </div>
    </div></section>

    <section className="tight"><div className="w">
      <Head k="Autres secteurs" title="Continuer la visite" />
      <div className="pn">
        <Link to={`/secteurs/${prev.slug}`} className="pv"><Icons.ArrowLeft size={22} /><div><small>Secteur précédent</small><b>{prev.name}</b></div></Link>
        <Link to={`/secteurs/${next.slug}`} className="nx"><div><small>Secteur suivant</small><b>{next.name}</b></div><Icons.ArrowRight size={22} /></Link>
      </div>
    </div></section>

    <CTA to={`/devis?secteur=${s.slug}`} title="Un projet dans ce secteur ?" text="Décrivez-nous votre besoin, nous revenons vers vous rapidement." label="Demander un devis" />
  </>);
}
