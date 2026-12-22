import { useEffect, useState } from "react";
import useInView from "../hooks/useInView.js";

export default function Counter({ to, from = 0, suffix = "", duration = 1600 }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [v, setV] = useState(from);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    let raf, t0;
    const step = (t) => {
      t0 ??= t;
      const p = Math.min((t - t0) / duration, 1);
      setV(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, from, duration]);
  return <span ref={ref}>{v}{suffix}</span>;
}
