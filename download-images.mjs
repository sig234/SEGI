// Usage (à la racine du projet) : node download-images.mjs   (Node 18+)
// Photos Pexels. Les anciennes images du même nom sont sauvegardées en *.old
import { mkdir, writeFile, copyFile } from "node:fs/promises";

const images = {
  "slide-side4.png": 5802822,        // hero : station totale sur chantier
  "about.jpg": 8961260,              // équipe sur le terrain
  "about-equipe.jpg": 544971,        // ingénieurs avec plans
  "serv-energie.jpg": 4320473,       // panneaux solaires
  "serv-genie-civil.jpg": 5802821,   // topographe sur chantier
  "serv-environnement.jpg": 37969406,// forêt et pont vus du ciel
  "serv-eau.jpg": 732547,            // cours d'eau entre les champs
  "secteur-agricole.jpg": 732547,
  "secteur-bati.jpg": 8961025,
  "secteur-hydrologique.jpg": 37969406,
  "secteur-minier.jpg": 2101134,
  "secteur-industriel.jpg": 2101135,
};

const dir = "public/images";
await mkdir(dir, { recursive: true });

for (const [name, id] of Object.entries(images)) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = Buffer.from(await res.arrayBuffer());
    await copyFile(`${dir}/${name}`, `${dir}/${name}.old`).catch(() => {});
    await writeFile(`${dir}/${name}`, data);
    console.log("OK   ", name);
  } catch (e) {
    console.log("ECHEC", name, e.message);
  }
}