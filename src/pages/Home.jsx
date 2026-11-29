import { Link } from "react-router-dom";
import { features } from "../data.js";

export default function Home() {
  return (
    <>
      <section className="hero mb-5">
        <h1>
          Study less chaos.
          <br />
          Get more done.
        </h1>
        <p className="lead">
          Plan tasks, stay focused and track your GPA in one simple place.
        </p>
        <Link to="/features" className="btn btn-accent btn-lg">
          Try the tools
        </Link>
      </section>
      <div className="row g-4">
        {features.map((f) => (
          <div className="col-12 col-md-4" key={f.id}>
            <Link to={`/features/${f.id}`} className="card-tool h-100">
              <div className="fs-1">{f.icon}</div>
              <h3>{f.name}</h3>
              <p>{f.short}</p>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}

