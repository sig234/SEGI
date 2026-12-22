import { Link } from "react-router-dom";
import Contours from "./Contours.jsx";

export default function PageHero({ crumb, title, text }) {
  return (
    <div className="phero"><Contours />
      <div className="w">
        <div className="bc"><Link to="/">Accueil</Link> / {crumb}</div>
        <h1>{title}</h1>{text && <p>{text}</p>}
      </div>
    </div>
  );
}
