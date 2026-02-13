import { useEffect, useState } from "react";
import { useUsers } from "../context/UsersContext";
import { useNavigate, useParams, Link } from "react-router-dom";

export default function UserForm({ mode }) {
  const { users, addUser, updateUser } = useUsers();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (mode === "edit") {
      const user = users.find((u) => u.id === Number(id));
      if (user) {
        setForm({
          name: user.name ?? "",
          email: user.email ?? "",
          phone: user.phone ?? "",
          company: user.company?.name ?? "",
        });
      }
    }
  }, [mode, id, users]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const data = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: { name: form.company },
    };

    if (mode === "create") addUser(data);
    else updateUser(id, data);

    navigate("/annuaire");
  }

  return (
    <div className="card" style={{ maxWidth: 520 }}>
      <h2 style={{ marginTop: 0 }}>
        {mode === "create" ? "Ajouter un professionnel" : "Modifier un professionnel"}
      </h2>

      <form onSubmit={handleSubmit} className="section">
        <input className="input" name="name" value={form.name} onChange={handleChange} placeholder="Nom" />
        <input className="input" name="email" value={form.email} onChange={handleChange} placeholder="Email" />
        <input className="input" name="phone" value={form.phone} onChange={handleChange} placeholder="Téléphone" />
        <input className="input" name="company" value={form.company} onChange={handleChange} placeholder="Entreprise" />

        <div className="actions">
          <button className="btn btn-primary" type="submit">Valider</button>
          <Link className="btn" to="/annuaire">Annuler</Link>
        </div>
      </form>
    </div>
  );
}
