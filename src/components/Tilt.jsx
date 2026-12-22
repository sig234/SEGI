import { useRef } from "react";

/* Inclinaison 3D + halo lumineux qui suit la souris */
export default function Tilt({ children, className = "", max = 7 }) {
  const ref = useRef(null);
  const set = (o) => Object.entries(o).forEach(([k, v]) => ref.current.style.setProperty(k, v));
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    set({ "--ry": `${(x - 0.5) * max * 2}deg`, "--rx": `${-(y - 0.5) * max * 2}deg`, "--mx": `${x * 100}%`, "--my": `${y * 100}%` });
  };
  const leave = () => set({ "--rx": "0deg", "--ry": "0deg" });
  return <div ref={ref} className={`tilt ${className}`} onMouseMove={move} onMouseLeave={leave}>{children}</div>;
}
