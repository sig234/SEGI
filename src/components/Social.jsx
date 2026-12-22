import { Icons } from "./Icon.jsx";
import { contact } from "../data.js";

const items = [["linkedin", "LinkedIn", Icons.Linkedin], ["facebook", "Facebook", Icons.Facebook], ["youtube", "YouTube", Icons.Youtube], ["instagram", "Instagram", Icons.Instagram]];

// N'affiche que les réseaux dont le lien est renseigné dans data.js
export default function Social() {
  const list = items.filter(([k]) => contact.social[k]);
  if (!list.length) return null;
  return (
    <div className="social">
      {list.map(([k, label, I]) => <a key={k} href={contact.social[k]} target="_blank" rel="noreferrer" aria-label={label}><I size={15} /></a>)}
    </div>
  );
}
