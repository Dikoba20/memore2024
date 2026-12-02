
import { useState } from "react";
import "./Admin.css";

function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/auth/login/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Identifiants incorrects."
        );
      }

      if (!data.access || !data.refresh) {
        throw new Error("Réponse invalide du serveur.");
      }

      sessionStorage.setItem("adminAccess", data.access);
      sessionStorage.setItem("adminRefresh", data.refresh);

      onLogin();
    } catch (err) {
      setError(
        err.message || "Impossible de contacter le serveur."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-decoration admin-decoration-one"></div>
      <div className="admin-login-decoration admin-decoration-two"></div>
      <div className="admin-login-grid"></div>

      <form className="admin-login-card" onSubmit={handleSubmit}>
        <a href="/" className="admin-login-logo">
          MÉMOIRE<span>2046</span>
        </a>

        <div className="admin-login-symbol">
          <div className="admin-login-icon">✦</div>
        </div>

        <span className="admin-eyebrow">
          ESPACE PRIVÉ · ACCÈS SÉCURISÉ
        </span>

        <h1>
          Le musée vous <span>attend.</span>
        </h1>

        <p className="admin-login-description">
          Connectez-vous à votre espace pour piloter,
          enrichir et faire évoluer les univers de
          MÉMOIRE 2046.
        </p>

        <div className="admin-login-fields">
          <div className="admin-field">
            <label htmlFor="admin-username">
              Nom d'utilisateur
            </label>

            <input
              id="admin-username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Votre nom d'utilisateur"
              autoComplete="username"
              required
            />
          </div>

          <div className="admin-field">
            <label htmlFor="admin-password">
              Mot de passe
            </label>

            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Votre mot de passe"
              autoComplete="current-password"
              required
            />
          </div>
        </div>

        {error && (
          <div className="admin-login-error">
            <span>!</span>
            {error}
          </div>
        )}

        <button
          type="submit"
          className="admin-login-button"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="admin-spinner"></span>
              Connexion en cours...
            </>
          ) : (
            <>
              Accéder à l'administration
              <span>→</span>
            </>
          )}
        </button>

        <a href="/" className="admin-back-link">
          ← Retour à l'expérience du musée
        </a>

        <div className="admin-login-footer">
          <span className="admin-security-dot"></span>
          MÉMOIRE 2046 · Administration sécurisée
        </div>
      </form>
    </main>
  );
}

export default AdminLogin;
