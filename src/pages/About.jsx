import Head from "../components/Head.jsx";
import Icon, { Icons } from "../components/Icon.jsx";
import Img from "../components/Img.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import CTA from "../components/CTA.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { about, prestations, skills } from "../data.js";

export default function About() {
  useDocumentTitle("À propos");
  return (<>
    <PageHero crumb="À propos" title="Une équipe d’ingénieurs au service du territoire" text="Créée en 2020, SEGI est une société d’ingénierie pluridisciplinaire basée à Casablanca." />
    <section><div className="w g2">
      <Reveal variant="left">
        <Head k="Qui sommes-nous" title="Géomatique et infotechnologie" text={about.text} />
      </Reveal>
      <Reveal variant="right"><Img name="about.png" ratio="5/4" alt="SEGI" /></Reveal>
    </div></section>
    <section className="navy"><div className="w">
      <Head light k="Nos prestations" title="Deux métiers, un seul interlocuteur" />
      <div className="grid2">
        {prestations.map((p, i) => (
          <Reveal key={p.title} delay={i * 120}><div className="card dk"><div className="ic"><Icon name={p.icon} /></div><h3>{p.title}</h3><p>{p.text}</p></div></Reveal>
        ))}
      </div>
    </div></section>
    <section><div className="w g2 top">
      <div>
        <Head k="Compétences" title="Nos domaines d’intervention" />
        <ul className="skills one">{skills.map((s, i) => <Reveal as="li" key={s} delay={(i % 4) * 70}><Icons.Check size={16} />{s}</Reveal>)}</ul>
      </div>
      <Reveal variant="right" className="stick"><Img name="about-skills.jpg" ratio="4/5" alt="Nos domaines d’intervention" /></Reveal>
    </div></section>
    <CTA />
  </>);
}
