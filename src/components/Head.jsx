export default function Head({ k, title, text, light }) {
  return (
    <div className={`head ${light ? "light" : ""}`}>
      <div className="k">{k}</div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
