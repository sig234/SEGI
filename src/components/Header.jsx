import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon, { Icons } from "./Icon.jsx";
import Social from "./Social.jsx";
import { contact, sectors } from "../data.js";

const tel = (p) => p.replace(/[^\d+]/g, "");

export default function Header() {
  const [open, setOpen] = useState(false);   // menu mobile
  const [sub, setSub] = useState(false);     // sous-menu "Nos secteurs"
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); setSub(false); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    const esc = (e) => e.key === "Escape" && (setOpen(false), setSub(false));
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("keydown", esc); };
  }, []);

  return (<>
    <div className="topbar"><div className="w">
      <div className="tl">
        <a href={`mailto:${contact.email}`}><Icons.Mail size={14} />{contact.email}</a>
        <a href={`tel:${tel(contact.phones[0])}`}><Icons.Phone size={14} />{contact.phones[0]}</a>
      </div>
      <div className="tr"><span>{contact.support}</span><Social /></div>
    </div></div>

    <header className={scrolled ? "sc" : ""}>
      <div className="w bar">
        <Link to="/" className="brand"><img src="./images/logo.png" alt="SEGI Technology Reference" /></Link>
        <nav className={open ? "o" : ""} aria-label="Navigation principale">
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/a-propos">À propos</NavLink>
          <div className={`dd ${sub ? "o" : ""}`}>
            <NavLink to="/secteurs" className="dd-t">Nos secteurs</NavLink>
            <button className="dd-b" aria-label="Afficher les secteurs" aria-expanded={sub} onClick={() => setSub(!sub)}><Icons.ChevronDown size={16} /></button>
            <div className="dd-m">
              {sectors.map((s) => <NavLink key={s.slug} to={`/secteurs/${s.slug}`}><Icon name={s.icon} size={18} />{s.name}</NavLink>)}
              <NavLink to="/secteurs" end className="all">Tous les secteurs <Icons.ArrowRight size={15} /></NavLink>
            </div>
          </div>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <Link to="/devis" className="btn sm">Devis gratuit</Link>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <Icons.X /> : <Icons.Menu />}
        </button>
      </div>
    </header>
  </>);
}
