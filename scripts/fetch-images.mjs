// Télécharge les images de l'ancien site (segi.ma) vers public/images/ avec les noms attendus par le site.
// Usage : npm run images      (Node 18+, connexion internet requise)
import { readFile, writeFile, mkdir, access } from "node:fs/promises";

const manifest = JSON.parse(await readFile(new URL("./images.json", import.meta.url), "utf8"));
const dir = new URL("../public/images/", import.meta.url);
await mkdir(dir, { recursive: true });

let ok = 0, skipped = 0;
const failed = [];
for (const [name, urls] of Object.entries(manifest)) {
  const target = new URL(name, dir);
  if (await access(target).then(() => true, () => false)) { skipped++; continue; }
  let done = false;
  for (const url of urls) {
    try {
      const res = await fetch(encodeURI(url));
      if (!res.ok) continue;
      await writeFile(target, Buffer.from(await res.arrayBuffer()));
      done = true; ok++; console.log("✓", name); break;
    } catch { /* essaie l'URL suivante */ }
  }
  if (!done) { failed.push(name); console.log("✗", name); }
}
console.log(`\n${ok} téléchargées, ${skipped} déjà présentes, ${failed.length} en échec.`);
if (failed.length) console.log("À ajouter à la main dans public/images/ :", failed.join(", "));
