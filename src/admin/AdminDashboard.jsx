
import { useEffect, useState } from "react";
import "./Admin.css";

const API = "http://127.0.0.1:8000/api";

function AdminDashboard({ onLogout }) {
  const [stats, setStats] = useState({
    salles: 0,
    decouvertes: 0,
    medias: 0,
    contributions: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadStats() {
      try {
        const token = sessionStorage.getItem("adminAccess");

        if (!token) {
          onLogout();
          return;
        }

        const endpoints = [
          "salles/",
          "decouvertes/",
          "medias/",
          "contributions/",
        ];

        const responses = await Promise.all(
          endpoints.map((endpoint) =>
            fetch(`${API}/${endpoint}`, {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            })
          )
        );

        if (responses.some((response) => response.status === 401)) {
          throw new Error(
            "Session expirée. Veuillez vous reconnecter."
          );
        }

        if (responses.some((response) => !response.ok)) {
          throw new Error(
            "Impossible de charger les statistiques."
          );
        }

        const results = await Promise.all(
          responses.map((response) => response.json())
        );

        const countItems = (data) =>
          Array.isArray(data) ? data.length : data.count ?? 0;

        setStats({
          salles: countItems(results[0]),
          decouvertes: countItems(results[1]),
          medias: countItems(results[2]),
          contributions: countItems(results[3]),
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, [onLogout]);

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <a href="/" className="admin-sidebar-logo">
          MÉMOIRE<span>2046</span>
        </a>

        <div className="admin-sidebar-caption">
          DIGITAL MUSEUM · BACK OFFICE
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">D</div>

          <div className="admin-profile-info">
            <strong>Administrateur</strong>
            <small>Espace de gestion</small>
          </div>

          <span className="admin-profile-indicator"></span>
        </div>

        <span className="admin-menu-label">
          MENU PRINCIPAL
        </span>

        <nav className="admin-menu">
          <a href="#dashboard" className="active">
            <span className="admin-nav-icon">▦</span>
            Tableau de bord
            <span className="admin-nav-arrow">›</span>
          </a>

          <a href="#salles">
            <span className="admin-nav-icon">▤</span>
            Gestion des salles
          </a>

          <a href="#decouvertes">
            <span className="admin-nav-icon">✧</span>
            Découvertes
          </a>

          <a href="#medias">
            <span className="admin-nav-icon">▧</span>
            Médias
          </a>

          <a href="#contributions">
            <span className="admin-nav-icon">✉</span>
            Contributions
          </a>
        </nav>

        <div className="admin-sidebar-bottom">
          <a href="/" className="admin-public-link">
            <span>↗</span>
            Voir le musée
          </a>

          <button
            onClick={onLogout}
            className="admin-logout"
          >
            <span>⇥</span>
            Déconnexion
          </button>

          <div className="admin-sidebar-version">
            <span>VERSION 1.0</span>
            <span>© 2046</span>
          </div>
        </div>
      </aside>

      <main className="admin-main" id="dashboard">
        <header className="admin-topbar">
          <div>
            <span className="admin-eyebrow">
              ESPACE DE GESTION
            </span>

            <h1>Tableau de bord</h1>

            <p>
              Retrouvez ici l'activité de votre musée numérique.
            </p>
          </div>

          <div className="admin-topbar-right">
            <div className="admin-status">
              <span></span>
              Administration
            </div>

            <div className="admin-topbar-avatar">D</div>
          </div>
        </header>

        <section className="admin-welcome">
          <div className="admin-welcome-content">
            <span className="admin-welcome-label">
              BIENVENUE DANS VOTRE ESPACE
            </span>

            <h2>
              Le musée prend vie
              <br />
              <span>grâce à vous.</span>
            </h2>

            <p>
              Gérez les contenus, partagez les découvertes
              et faites évoluer les univers de MÉMOIRE 2046.
            </p>

            <a href="/" className="admin-welcome-link">
              Explorer le musée <span>↗</span>
            </a>
          </div>

          <div className="admin-welcome-art">
            <div className="admin-orbit admin-orbit-one"></div>
            <div className="admin-orbit admin-orbit-two"></div>
            <div className="admin-orbit admin-orbit-three"></div>
            <div className="admin-welcome-symbol">✦</div>
            <span className="admin-art-caption">
              EXPLORER · COMPRENDRE · IMAGINER
            </span>
          </div>
        </section>

        <section className="admin-stats-section">
          <div className="admin-section-heading">
            <div>
              <span className="admin-eyebrow">
                VUE D'ENSEMBLE
              </span>

              <h2>Activité du musée</h2>

              <p>
                Les données enregistrées dans votre plateforme.
              </p>
            </div>

            <div className="admin-live-indicator">
              <span></span>
              Données du serveur
            </div>
          </div>

          {loading ? (
            <div className="admin-message">
              <span className="admin-spinner"></span>
              Chargement des statistiques...
            </div>
          ) : error ? (
            <div className="admin-message admin-error">
              {error}
            </div>
          ) : (
            <div className="admin-stats-grid">
              <article className="admin-stat-card">
                <div className="admin-stat-top">
                  <span className="admin-stat-icon">🌍</span>
                  <span className="admin-stat-index">01</span>
                </div>

                <p>Salles</p>
                <strong>{stats.salles}</strong>
                <small>Univers du musée</small>
                <div className="admin-stat-line"></div>
              </article>

              <article className="admin-stat-card">
                <div className="admin-stat-top">
                  <span className="admin-stat-icon">✧</span>
                  <span className="admin-stat-index">02</span>
                </div>

                <p>Découvertes</p>
                <strong>{stats.decouvertes}</strong>
                <small>Contenus scientifiques</small>
                <div className="admin-stat-line"></div>
              </article>

              <article className="admin-stat-card">
                <div className="admin-stat-top">
                  <span className="admin-stat-icon">▧</span>
                  <span className="admin-stat-index">03</span>
                </div>

                <p>Médias</p>
                <strong>{stats.medias}</strong>
                <small>Images et vidéos</small>
                <div className="admin-stat-line"></div>
              </article>

              <article className="admin-stat-card">
                <div className="admin-stat-top">
                  <span className="admin-stat-icon">✉</span>
                  <span className="admin-stat-index">04</span>
                </div>

                <p>Contributions</p>
                <strong>{stats.contributions}</strong>
                <small>Messages des visiteurs</small>
                <div className="admin-stat-line"></div>
              </article>
            </div>
          )}
        </section>

        <section className="admin-next-section">
          <div className="admin-next-symbol">✦</div>

          <div>
            <span className="admin-eyebrow">
              PROCHAINES FONCTIONNALITÉS
            </span>

            <h2>Votre musée, votre contenu.</h2>

            <p>
              L'espace est prêt à accueillir les outils de gestion
              pour créer, modifier et supprimer les salles,
              les découvertes et les médias.
            </p>
          </div>

          <span className="admin-next-number">2046</span>
        </section>

        <footer className="admin-footer">
          <span>© 2026 MÉMOIRE 2046</span>
          <span>Une expérience tournée vers le futur.</span>
        </footer>
      </main>
    </div>
  );
}

export default AdminDashboard;
