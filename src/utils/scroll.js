// Défilement vers une section de la page d'accueil (compatible HashRouter : pas de href="#id")
export function scrollToId(id, behavior = "smooth") {
  if (id === "top") { window.scrollTo({ top: 0, behavior }); return; }
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}
