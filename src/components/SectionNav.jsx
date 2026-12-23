// import { useEffect, useState } from "react";
// import { homeSections } from "../data.js";
// import { scrollToId } from "../utils/scroll.js";

// /* Points de navigation latéraux de l'accueil, avec suivi de la section visible (scroll-spy). */
// export default function SectionNav() {
//   const [active, setActive] = useState("top");
//   useEffect(() => {
//     const els = homeSections.map(([id]) => document.getElementById(id)).filter(Boolean);
//     const io = new IntersectionObserver(
//       (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
//       { rootMargin: "-45% 0px -50% 0px" }
//     );
//     els.forEach((el) => io.observe(el));
//     return () => io.disconnect();
//   }, []);
//   return (
//     <nav className="snav" aria-label="Sections de la page">
//       {homeSections.map(([id, label]) => (
//         <button key={id} className={active === id ? "on" : ""} onClick={() => scrollToId(id)} aria-label={label} aria-current={active === id}>
//           <span className="lb">{label}</span><span className="dt" />
//         </button>
//       ))}
//     </nav>
//   );
// }
