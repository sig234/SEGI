import useInView from "../hooks/useInView.js";

/* Apparition au scroll. variant: up | left | right | zoom — delay en ms — as: balise (div, li...) */
export default function Reveal({ children, as: Tag = "div", className = "", delay = 0, variant = "up" }) {
  const [ref, inView] = useInView({ threshold: 0.12 });
  return (
    <Tag ref={ref} className={`rv rv-${variant} ${inView ? "in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}
