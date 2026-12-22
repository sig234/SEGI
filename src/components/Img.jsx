import { useEffect, useRef, useState } from "react";
import { Icons } from "./Icon.jsx";

/* Affiche /public/images/<name> s'il existe, sinon un cadre indicatif. */
export default function Img({ name, ratio = "16/10", alt = "", className = "", priority = false }) {
  const [ok, setOk] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth) setLoaded(true); // image déjà en cache
  }, []);
  return (
    <div className={`img ${className}`} style={{ aspectRatio: ratio }}>
      {ok ? (
        <img ref={ref} src={`./images/${name}`} alt={alt} loading={priority ? "eager" : "lazy"}
          className={loaded ? "ld" : ""} onLoad={() => setLoaded(true)} onError={() => setOk(false)} />
      ) : (
        <span><Icons.ImagePlus size={22} /> images/{name}</span>
      )}
    </div>
  );
}
