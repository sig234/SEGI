/* Courbes de niveau : elles se tracent à l'arrivée puis dérivent lentement */
export default function Contours() {
  return (
    <svg className="contours" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {Array.from({ length: 14 }, (_, k) => (
        <path key={k} pathLength="1" style={{ "--i": k }}
          d={`M0 ${30 + k * 26} Q 200 ${k * 14} 400 ${80 + k * 22} T 800 ${50 + k * 28}`}
          fill="none" stroke={k % 4 ? "#ffffff" : "#7AC143"} strokeOpacity={k % 4 ? 0.12 : 0.5} />
      ))}
    </svg>
  );
}
