import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Head from "../Head.jsx";
import Icon, { Icons } from "../Icon.jsx";
import Img from "../Img.jsx";
import { expertises } from "../../data.js";

const DELAY = 6000;

/* Onglets interactifs : défilent seuls, se mettent en pause au survol */
export default function ExpertiseShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % expertises.length), DELAY);
    return () => clearTimeout(t);
  }, [active, paused]);

  const cur = expertises[active];
  return (
    <section id="expertises"><div className="w">
      <Head k="Domaines d’expertise" title="Ce que nous faisons de mieux" />
      <div className="xp" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        <div className={`xp-tabs ${paused ? "paused" : ""}`} role="tablist">
          {expertises.map((e, i) => (
            <button key={e.title} role="tab" aria-selected={i === active} className={`xp-tab ${i === active ? "on" : ""}`} onClick={() => setActive(i)}>
              <span className="ic"><Icon name={e.icon} size={20} /></span>{e.title}
              {i === active && <span className="xp-prog" key={active} style={{ animationDuration: `${DELAY}ms` }} />}
            </button>
          ))}
        </div>
        <div className="xp-panel" role="tabpanel" key={active}>
          <Img name={cur.image} ratio="16/9" alt={cur.title} />
          <div className="xp-body"><h3>{cur.title}</h3><p>{cur.text}</p><Link to={cur.to} className="more">En savoir plus <Icons.ArrowRight size={16} /></Link></div>
        </div>
      </div>
    </div></section>
  );
}
