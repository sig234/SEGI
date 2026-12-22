import Head from "../Head.jsx";
import Icon from "../Icon.jsx";
import Img from "../Img.jsx";
import Reveal from "../Reveal.jsx";
import Tilt from "../Tilt.jsx";
import { equipment } from "../../data.js";

export default function Equipment() {
  return (
    <section id="materiel"><div className="w">
      <Head k="Nos matériels" title="Des équipements de terrain de pointe" />
      <div className="grid3">
        {equipment.map((e, i) => (
          <Reveal key={e.name} delay={i * 120}>
            <Tilt>
              <article className="card pic">
                <Img name={e.image} ratio="4/3" alt={e.name} />
                <div className="pad"><div className="ic sm"><Icon name={e.icon} size={20} /></div><h3>{e.name}</h3><p>{e.text}</p></div>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </div></section>
  );
}
