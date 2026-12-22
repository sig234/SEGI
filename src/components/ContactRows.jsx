import Icon from "./Icon.jsx";
import { contact } from "../data.js";

const tel = (p) => p.replace(/[^\d+]/g, "");

// Coordonnées de SEGI. only = ["phone", "email"] pour n'afficher qu'une partie.
export default function ContactRows({ only }) {
  const rows = [
    ["address", "MapPin", "Adresse", contact.address],
    ["phone", "Phone", "Téléphone", contact.phones.map((p) => <a key={p} href={`tel:${tel(p)}`}>{p}</a>)],
    ["email", "Mail", "Email", <a href={`mailto:${contact.email}`}>{contact.email}</a>],
    ["hours", "Clock", "Horaires", <>{contact.hours.map((h) => <span key={h}>{h}</span>)}<span>{contact.support}</span></>],
  ].filter(([k]) => !only || only.includes(k));
  return rows.map(([k, i, t, v]) => (
    <div className="irow" key={k}><div className="ic sm"><Icon name={i} size={20} /></div><div><b>{t}</b><span>{v}</span></div></div>
  ));
}