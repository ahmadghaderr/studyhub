import { Routes, Route, NavLink, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Features from "./pages/Features.jsx";
import FeatureDetail from "./pages/FeatureDetail.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  return (
    <>
      <nav className="navbar navbar-expand-md sticky-top site-nav">
        <div className="container">
          <Link className="navbar-brand brand" to="/">
            StudyHub
          </Link>
          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
            aria-label="Toggle menu"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav ms-auto gap-md-2">
              {[
                ["/", "Home"],
                ["/about", "About"],
                ["/features", "Features"],
                ["/contact", "Contact"],
              ].map(([to, label]) => (
                <li className="nav-item" key={to}>
                  <NavLink end className="nav-link" to={to}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
      <main className="container py-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/features/:id" element={<FeatureDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <p>
                Page not found. <Link to="/">Go home</Link>
              </p>
            }
          />
        </Routes>
      </main>
      <footer className="site-footer py-4 text-center">
        © 2026 StudyHub · CSCI426 Project
      </footer>
    </>
  );
}

