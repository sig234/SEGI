import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { sectors } from "../data.js";

/* Barre collante : passer d'un secteur à l'autre sans revenir à la liste. */
export default function SectorNav() {
  const box = useRef(null);
  useEffect(() => {
    const c = box.current, a = c?.querySelector("a.active:not(.all)");
    if (c && a) c.scrollTo({ left: a.offsetLeft - c.clientWidth / 2 + a.clientWidth / 2 });
  }, []);
  return (
    <div className="snb"><div className="w" ref={box}>
      <NavLink to="/secteurs" end className="all">Tous les secteurs</NavLink>
      {sectors.map((s) => <NavLink key={s.slug} to={`/secteurs/${s.slug}`}>{s.name}</NavLink>)}
    </div></div>
  );
}
