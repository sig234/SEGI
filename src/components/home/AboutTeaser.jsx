import { Link } from "react-router-dom";
import Head from "../Head.jsx";
import Img from "../Img.jsx";
import Reveal from "../Reveal.jsx";
import { Icons } from "../Icon.jsx";
import { about } from "../../data.js";

export default function AboutTeaser() {
  return (
    <section id="apropos" className="alt"><div className="w g2">
      <Reveal variant="left"><Img name="about.png" ratio="5/4" alt="SEGI" /></Reveal>
      <Reveal variant="right">
        <Head k="À propos" title="Société d’ingénierie pluridisciplinaire" text={about.text} />
        <Link to="/a-propos" className="btn navy">En savoir plus <Icons.ArrowRight size={18} /></Link>
      </Reveal>
    </div></section>
  );
}
