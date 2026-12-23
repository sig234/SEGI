import Head from "../Head.jsx";
import Icon from "../Icon.jsx";
import Reveal from "../Reveal.jsx";
import { intro, pillars } from "../../data.js";

export default function Pillars() {
  return (
    <section id="offres"><div className="w">
      <Head k="Nos offres" title="Nous offrons plusieurs services dans plusieurs domaines" />
      <div className="lead">{intro.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
      <div className="grid3">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 120}>
            <div className="card cardpillars"><div className="ic ic2"><Icon name={p.icon} /></div><h3>{p.title}</h3><p>{p.text}</p></div>
          </Reveal>
        ))}
      </div>
    </div></section>
  );
}
