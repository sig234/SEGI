import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Contours from "../Contours.jsx";
import Img from "../Img.jsx";
import { Icons } from "../Icon.jsx";
import { heroSlides, heroWords } from "../../data.js";

const dots = [[12, 22], [34, 70], [58, 18], [74, 64], [88, 30], [46, 44]];

export default function Hero() {
  const ref = useRef(null);
  const [word, setWord] = useState(0);
  const [slide, setSlide] = useState(0);
  const [hold, setHold] = useState(false);
  const n = heroSlides.length;

  // mot qui change dans le titre
  useEffect(() => {
    const t = setInterval(() => setWord((i) => (i + 1) % heroWords.length), 2800);
    return () => clearInterval(t);
  }, []);

  // diaporama automatique (pause au survol)
  useEffect(() => {
    if (hold || n < 2) return;
    const t = setInterval(() => setSlide((i) => (i + 1) % n), 5000);
    return () => clearInterval(t);
  }, [hold, n]);

  // parallaxe à la souris (variables CSS, aucun re-render)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    ref.current.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <section id="top" className="hero" ref={ref} onMouseMove={onMove}>
      <Contours />
      <div className="dots" aria-hidden>
        {dots.map(([x, y], k) => <i key={k} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${k * 0.55}s` }} />)}
      </div>
      <div className="w hgrid">
        <div className="hcopy">
          <span className="tag">Géomatique · Digital · Ingénierie</span>
          <h1>Construisons ensemble notre <em key={word} className="rw">{heroWords[word]}</em></h1>
          <p>L’expertise géomatique, topographique et cartographique au service du territoire.</p>
          <div className="row">
            <Link to="/contact" className="btn">Contactez-nous <Icons.ArrowRight size={18} /></Link>
            <Link to="/secteurs" className="btn ghost">Nos secteurs</Link>
          </div>
        </div>
        <div className="hvisual" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <div className="hlayer">
            <div className="slides">
              {heroSlides.map((name, k) => (
                <div key={name} className={`slide ${k === slide ? "on" : ""}`} aria-hidden={k !== slide}>
                  <Img name={name} ratio="5/4" alt="SEGI" className="dark" priority={k === 0} />
                </div>
              ))}
            </div>
            {n > 1 && (
              <div className="sl-ctl">
                <button onClick={() => setSlide((slide - 1 + n) % n)} aria-label="Précédent"><Icons.ChevronLeft size={18} /></button>
                {heroSlides.map((name, k) => <button key={name} className={`pt ${k === slide ? "on" : ""}`} onClick={() => setSlide(k)} aria-label={`Image ${k + 1}`} />)}
                <button onClick={() => setSlide((slide + 1) % n)} aria-label="Suivant"><Icons.ChevronRight size={18} /></button>
              </div>
            )}
          </div>
          <span className="fb fb1"><Icons.Plane size={16} /> Drone RTK</span>
          <span className="fb fb2"><Icons.Satellite size={16} /> Télédétection</span>
          <span className="fb fb3"><Icons.Map size={16} /> SIG métiers</span>
        </div>
      </div>
    </section>
  );
}
