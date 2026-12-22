import { Link } from "react-router-dom";
import Head from "../Head.jsx";
import Icon, { Icons } from "../Icon.jsx";
import Reveal from "../Reveal.jsx";
import { sectors } from "../../data.js";

export default function SectorsBand() {
  return (
    <section id="secteurs" className="navy"><div className="w">
      <Head light k="Nos secteurs" title="Une expertise pour chaque métier" />
      <div className="chips">
        {sectors.map((s, i) => (
          <Reveal key={s.slug} delay={i * 70} variant="zoom">
            <Link to={`/secteurs/${s.slug}`} className="chip"><Icon name={s.icon} size={20} />{s.name}<Icons.ArrowUpRight size={16} /></Link>
          </Reveal>
        ))}
      </div>
    </div></section>
  );
}
