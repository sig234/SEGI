import { useLocation, useNavigate } from "react-router-dom";
import { scrollToId } from "../utils/scroll.js";

/* Lien vers une section de l'accueil : défile si on y est déjà, sinon navigue puis défile. */
export default function SectionLink({ id, children, className = "", onClick }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const go = (e) => {
    e.preventDefault();
    onClick?.();
    if (pathname === "/") scrollToId(id);
    else navigate("/", { state: { scrollTo: id } });
  };
  return <a href="#/" className={className} onClick={go}>{children}</a>;
}
