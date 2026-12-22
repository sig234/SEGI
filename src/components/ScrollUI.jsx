import { useEffect, useRef, useState } from "react";
import { Icons } from "./Icon.jsx";

/* Barre de progression de lecture + bouton "retour en haut" */
export default function ScrollUI() {
  const bar = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
        setShow(h.scrollTop > 600);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return (<>
    <div className="progress" ref={bar} aria-hidden />
    <button className={`totop ${show ? "show" : ""}`} aria-label="Retour en haut" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <Icons.ArrowUp size={20} />
    </button>
  </>);
}
