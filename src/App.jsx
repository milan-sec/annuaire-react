import { Routes, Route, Link } from "react-router-dom";
import Landing from "./pages/Landing";
import Directory from "./pages/Directory";
import UserForm from "./pages/UserForm";
import UserDetail from "./pages/UserDetail";
import { useTheme } from "./context/ThemeContext.jsx";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="container">
      <nav className="nav">
        <Link to="/">Accueil</Link>
        <Link to="/annuaire">Annuaire</Link>
        <Link to="/annuaire/ajouter">Ajouter</Link>

        <div className="spacer" />

        <button className="btn" onClick={toggleTheme}>
          {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
        </button>
      </nav>

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/annuaire" element={<Directory />} />
        <Route path="/annuaire/ajouter" element={<UserForm mode="create" />} />
        <Route path="/annuaire/:id" element={<UserDetail />} />
        <Route path="/annuaire/:id/modifier" element={<UserForm mode="edit" />} />
      </Routes>
    </div>
  );
}
