import { Link } from "react-router-dom";
import Social from "./Social.jsx";
import { contact, sectors } from "../data.js";

const tel = (p) => p.replace(/[^\d+]/g, "");

export default function Footer() {
  return (
    <footer><div className="w fg">
      <div>
        <img src="./images/logo.png" alt="SEGI" className="flogo" />
        <p>Société d'étude  Geomatic  et infotechnologies — Technology reference.</p>
        <p className="sup">{contact.support}</p>
        <Social />
      </div>
      <div>
        <h4>Navigation</h4>
        <Link to="/">Accueil</Link><Link to="/a-propos">À propos</Link><Link to="/secteurs">Nos secteurs</Link><Link to="/contact">Contact</Link>
        
      </div>
      <div>
        <h4>Nos secteurs</h4>
        {sectors.map((s) => <Link key={s.slug} to={`/secteurs/${s.slug}`}>{s.name}</Link>)}
      </div>
      <div>
        <h4>Contact</h4>
        <span>{contact.address}</span>
        <a href={`tel:${tel(contact.phones[0])}`}>{contact.phones[0]}</a>
        <a href={`tel:${tel(contact.phones[1])}`}>{contact.phones[1]}</a>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        {contact.hours.map((h) => <span key={h}>{h}</span>)}
      </div>
    </div><div className="copy">© {new Date().getFullYear()} SEGI. Tous droits réservés.</div></footer>
  );
}
