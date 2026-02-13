import { useMemo, useState } from "react";
import { useUsers } from "../context/UsersContext";
import { Link } from "react-router-dom";

export default function Directory() {
  const { users, deleteUser } = useUsers();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    if (!s) return users;

    return users.filter((u) => {
      const name = (u.name ?? "").toLowerCase();
      const email = (u.email ?? "").toLowerCase();
      const phone = (u.phone ?? "").toLowerCase();
      const company = (u.company?.name ?? "").toLowerCase();
      return (
        name.includes(s) ||
        email.includes(s) ||
        phone.includes(s) ||
        company.includes(s)
      );
    });
  }, [users, search]);

  return (
    <div className="section">
      <div className="row">
        <input
          className="input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher (nom, email, téléphone, company)…"
        />
        <Link className="btn btn-primary" to="/annuaire/ajouter">
          + Ajouter
        </Link>
      </div>

      <p className="meta">
        Résultats : <b>{filtered.length}</b> / {users.length}
      </p>

      <div className="grid">
        {filtered.map((u) => (
          <div className="card" key={u.id}>
            <h3>{u.name}</h3>
            <p className="meta">{u.email}</p>
            <p className="meta">{u.phone}</p>
            <span className="badge">{u.company?.name}</span>

            <div className="actions">
              <Link className="btn" to={`/annuaire/${u.id}`}>Voir</Link>
              <Link className="btn" to={`/annuaire/${u.id}/modifier`}>Modifier</Link>
              <button
                className="btn btn-danger"
                onClick={() => {
                  if (confirm("Supprimer ?")) deleteUser(u.id);
                }}
              >
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
