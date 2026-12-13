import { Link } from "react-router-dom";
import { MODEL } from "../data/content.js";

function Group({ label, items }) {
  return (
    <div>
      <p className="model-label">{label}</p>
      <ul className="model-items plain">
        {items.map((i) => (
          <li key={i.name}>
            <h3>{i.name}</h3>
            <p>{i.text}</p>
            <Link to={i.to}>{i.link} →</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Infrastructure (leagues, clubs, FedOS) and programs (partnerships, incubation).
export default function ModelGrid({ light = false }) {
  return (
    <div className={"model" + (light ? " light" : "")}>
      <Group label="Infrastructure" items={MODEL.infrastructure} />
      <Group label="Programs" items={MODEL.programs} />
    </div>
  );
}
