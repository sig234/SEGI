import Counter from "../Counter.jsx";
import { stats } from "../../data.js";

export default function Stats() {
  return (
    <div className="w stats"><div className="sg">
      {stats.map((s) => (
        <div key={s.label}>
          <b><Counter to={s.value} from={s.from} suffix={s.suffix} /></b>
          <span>{s.label}</span>
        </div>
      ))}
    </div></div>
  );
}
