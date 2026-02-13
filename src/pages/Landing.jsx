import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="section">
      <div className="card">
        <h1 style={{ marginTop: 0 }}>Annuaire des Professionnels</h1>
        <p className="meta">
          Application React multi-pages : routing, appels API, CRUD simulé en local.
        </p>
        <Link to="/annuaire" className="btn btn-primary">
          Accéder à l’annuaire
        </Link>
      </div>

      <div className="grid">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Objectif</h2>
          <p className="meta">
            Gérer une liste de professionnels : affichage, ajout, modification et suppression.
          </p>
        </div>
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Fonctionnalités</h2>
          <ul className="meta">
            <li>Liste depuis JsonPlaceholder</li>
            <li>Formulaires contrôlés</li>
            <li>CRUD local (API non persistante)</li>
            <li>Bonus : Recherche + Dark mode</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
