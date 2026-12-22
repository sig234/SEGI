import { Link } from "react-router-dom";
import { Icons } from "./Icon.jsx";

export default function CTA({ to = "/devis", title = "Un projet en tête ?", text = "Parlons-en avec nos ingénieurs.", label = "Demander un devis" }) {
  return (
    <div className="w"><div className="cta">
      <div><h2>{title}</h2><p>{text}</p></div>
      <Link to={to} className="btn">{label} <Icons.ArrowRight size={18} /></Link>
    </div></div>
  );
}
