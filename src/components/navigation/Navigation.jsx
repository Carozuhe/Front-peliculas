import { Link } from "react-router-dom";

export default function Navigation() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          🎥 Admin Pelis
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/generos">Géneros</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/directores">Directores</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/productoras">Productoras</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/tipos">Tipos</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/medias">Medias</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
