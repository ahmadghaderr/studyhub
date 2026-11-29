import { Link } from "react-router-dom";
import { features } from "../data.js";

export default function Features() {
  return (
    <>
      <h1>Features</h1>
      <p className="text-muted">Choose a tool to open it.</p>
      <div className="list-group mt-4">
        {features.map((f) => (
          <Link key={f.id} to={`/features/${f.id}`} className="list-group-item list-group-item-action d-flex gap-3 align-items-center py-3">
            <span className="fs-2">{f.icon}</span>
            <span><strong>{f.name}</strong><br /><span className="text-muted">{f.short}</span></span>
          </Link>
        ))}
      </div>
    </>
  );
}
