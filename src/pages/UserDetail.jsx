import { Link, useParams } from "react-router-dom";
import { useUsers } from "../context/UsersContext";

export default function UserDetail() {
  const { id } = useParams();
  const { users } = useUsers();

  const user = users.find((u) => u.id === Number(id));
  if (!user) return <p className="meta">Introuvable</p>;

  return (
    <div className="card" style={{ maxWidth: 620 }}>
      <h2 style={{ marginTop: 0 }}>{user.name}</h2>
      <p className="meta"><b>Email :</b> {user.email}</p>
      <p className="meta"><b>Téléphone :</b> {user.phone}</p>
      <p className="meta"><b>Company :</b> {user.company?.name}</p>

      <div className="actions">
        <Link className="btn" to="/annuaire">← Retour</Link>
        <Link className="btn" to={`/annuaire/${user.id}/modifier`}>Modifier</Link>
      </div>
    </div>
  );
}
