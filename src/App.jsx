
import { useEffect, useState, useCallback } from "react";
import "./App.css";
import RoomPage from "./RoomPage";
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import "./animations/animations.css";
import {
  IntroLoader,
  Starfield,
  ScrollProgress,
  CountUp,
  useMotionEffects,
  shouldPlayIntro,
} from "./animations/Effects";

/* =====================================================
   LES SALLES DU MUSÉE
===================================================== */

const rooms = [
  {
    number: "SALLE 01",
    icon: "🌍",
    title: "Planète et environnement",
    description:
      "Découvrez les innovations qui protègent notre planète et préparent un avenir durable.",
  },
  {
    number: "SALLE 02",
    icon: "🧬",
    title: "Santé et médecine",
    description:
      "Explorez les progrès scientifiques qui transforment la médecine et sauvent des vies.",
  },
  {
    number: "SALLE 03",
    icon: "🤖",
    title: "Intelligence artificielle et technologie",
    description:
      "Entrez dans l'univers des robots, de l'intelligence artificielle et du numérique.",
  },
  {
    number: "SALLE 04",
    icon: "🚀",
    title: "Espace et exploration",
    description:
      "Voyagez à travers les grandes missions spatiales et les mystères de l'univers.",
  },
  {
    number: "SALLE 05",
    icon: "💡",
    title: "Les héros invisibles",
    description:
      "Rencontrez les personnes et les initiatives qui font avancer l'humanité.",
  },
];

/* =====================================================
   BASE DE RECHERCHE
===================================================== */

const searchEntries = [
  {
    title: "L'Accord de Paris",
    room: "Planète et environnement",
    number: "SALLE 01",
    icon: "🌍",
    year: "2015",
    category: "Climat",
    keywords: "accord paris réchauffement climatique cop21",
  },
  {
    title: "Landsat 9 : observer la Terre",
    room: "Planète et environnement",
    number: "SALLE 01",
    icon: "🌍",
    year: "2021",
    category: "Observation",
    keywords: "satellite terre nasa images espace",
  },
  {
    title: "La révolution des énergies renouvelables",
    room: "Planète et environnement",
    number: "SALLE 01",
    icon: "🌍",
    year: "2006–2026",
    category: "Énergie",
    keywords: "solaire éolien énergie panneaux électriques",
  },
  {
    title: "Protéger la biodiversité",
    room: "Planète et environnement",
    number: "SALLE 01",
    icon: "🌍",
    year: "2020–2026",
    category: "Biodiversité",
    keywords: "animaux espèces nature forêt environnement",
  },

  {
    title: "Les vaccins à ARN messager",
    room: "Santé et médecine",
    number: "SALLE 02",
    icon: "🧬",
    year: "2020",
    category: "Vaccins",
    keywords: "arn covid vaccin médecine santé",
  },
  {
    title: "Les robots chirurgicaux",
    room: "Santé et médecine",
    number: "SALLE 02",
    icon: "🧬",
    year: "2000–2026",
    category: "Chirurgie",
    keywords: "robot opération chirurgie hôpital",
  },
  {
    title: "L'IA au service du diagnostic",
    room: "Santé et médecine",
    number: "SALLE 02",
    icon: "🧬",
    year: "2010–2026",
    category: "Intelligence artificielle",
    keywords: "intelligence artificielle diagnostic maladie radiologie",
  },
  {
    title: "CRISPR et l'édition génétique",
    room: "Santé et médecine",
    number: "SALLE 02",
    icon: "🧬",
    year: "2012–2026",
    category: "Génétique",
    keywords: "crispr adn génétique gènes recherche",
  },

  {
    title: "Les robots humanoïdes",
    room: "Intelligence artificielle et technologie",
    number: "SALLE 03",
    icon: "🤖",
    year: "2020–2026",
    category: "Robotique",
    keywords: "robot humanoïde machine automatisation",
  },
  {
    title: "Les interfaces cerveau-machine",
    room: "Intelligence artificielle et technologie",
    number: "SALLE 03",
    icon: "🤖",
    year: "2016–2026",
    category: "Neurotechnologie",
    keywords: "cerveau interface machine neurologie",
  },
  {
    title: "L'informatique quantique",
    room: "Intelligence artificielle et technologie",
    number: "SALLE 03",
    icon: "🤖",
    year: "2010–2026",
    category: "Informatique",
    keywords: "quantique ordinateur calcul informatique qubit",
  },
  {
    title: "Les véhicules autonomes",
    room: "Intelligence artificielle et technologie",
    number: "SALLE 03",
    icon: "🤖",
    year: "2010–2026",
    category: "Transport",
    keywords: "voiture autonome véhicule transport conduite",
  },

  {
    title: "Perseverance sur Mars",
    room: "Espace et exploration",
    number: "SALLE 04",
    icon: "🚀",
    year: "2020",
    category: "Mars",
    keywords: "perseverance rover nasa planète rouge",
  },
  {
    title: "Le télescope James Webb",
    room: "Espace et exploration",
    number: "SALLE 04",
    icon: "🚀",
    year: "2021",
    category: "Astronomie",
    keywords: "james webb télescope étoiles galaxies univers",
  },
  {
    title: "La mission DART",
    room: "Espace et exploration",
    number: "SALLE 04",
    icon: "🚀",
    year: "2022",
    category: "Défense planétaire",
    keywords: "dart astéroïde planète nasa collision",
  },
  {
    title: "Le programme Artemis",
    room: "Espace et exploration",
    number: "SALLE 04",
    icon: "🚀",
    year: "2022–2026",
    category: "Exploration",
    keywords: "artemis lune astronautes nasa exploration spatiale",
  },

  {
    title: "Les bénévoles",
    room: "Les héros invisibles",
    number: "SALLE 05",
    icon: "💡",
    year: "Chaque jour",
    category: "Solidarité",
    keywords: "bénévolat aide humanitaire association solidarité",
  },
  {
    title: "Les femmes dans les sciences",
    room: "Les héros invisibles",
    number: "SALLE 05",
    icon: "💡",
    year: "Depuis toujours",
    category: "Science",
    keywords: "femmes scientifiques recherche égalité",
  },
  {
    title: "Les enseignants",
    room: "Les héros invisibles",
    number: "SALLE 05",
    icon: "💡",
    year: "Chaque génération",
    category: "Éducation",
    keywords: "école professeur enseignant formation apprentissage",
  },
  {
    title: "Les citoyens innovateurs",
    room: "Les héros invisibles",
    number: "SALLE 05",
    icon: "💡",
    year: "Aujourd'hui et demain",
    category: "Innovation",
    keywords: "citoyen projet innovation communauté invention",
  },
];

/* =====================================================
   NORMALISATION DE LA RECHERCHE
===================================================== */

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

/* =====================================================
   COMPOSANT PRINCIPAL
===================================================== */

function App() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllResults, setShowAllResults] = useState(false);

  /* intro cinématique : une seule fois par session */
  const [playIntro] = useState(
    () => !window.location.pathname.startsWith("/admin") && shouldPlayIntro()
  );
  const [introDone, setIntroDone] = useState(!playIntro);

  /* =====================================================
     GESTION DES PAGES ADMIN
  ===================================================== */

  const [adminPath, setAdminPath] = useState(
    window.location.pathname
  );

  const navigateAdmin = useCallback((path) => {
    window.history.pushState({}, "", path);
    setAdminPath(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleLogout = useCallback(() => {
    sessionStorage.removeItem("adminAccess");
    sessionStorage.removeItem("adminRefresh");
    navigateAdmin("/admin");
  }, [navigateAdmin]);

  /* GESTION DU RETOUR NAVIGATEUR */

  useEffect(() => {
    const handleBack = () => {
      setAdminPath(window.location.pathname);
    };

    window.addEventListener("popstate", handleBack);

    return () => {
      window.removeEventListener("popstate", handleBack);
    };
  }, []);

  /* =====================================================
     ANIMATIONS AU DÉFILEMENT
  ===================================================== */

  useEffect(() => {
    if (selectedRoom || adminPath.startsWith("/admin")) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [selectedRoom, adminPath]);

  /* =====================================================
     EFFETS INTERACTIFS (parallaxe, cartes 3D, boutons…)
  ===================================================== */

  useMotionEffects(
    introDone && !selectedRoom && !adminPath.startsWith("/admin")
  );

  /* =====================================================
     RECHERCHE
  ===================================================== */

  const filteredResults = searchQuery.trim()
    ? searchEntries.filter((item) => {
        const searchableText = normalizeText(
          `${item.title} ${item.room} ${item.number} ${item.year} ${item.category} ${item.keywords}`
        );

        return searchableText.includes(normalizeText(searchQuery));
      })
    : [];

  const visibleResults = showAllResults
    ? filteredResults
    : filteredResults.slice(0, 8);

  /* OUVRIR UNE SALLE DEPUIS LA RECHERCHE */

  const openRoom = (roomTitle) => {
    const foundRoom = rooms.find(
      (item) => item.title === roomTitle
    );

    if (foundRoom) {
      setSelectedRoom(foundRoom);
      setSearchQuery("");
      setShowAllResults(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  /* =====================================================
     AFFICHAGE ADMINISTRATION
  ===================================================== */

  if (adminPath.startsWith("/admin")) {
    if (adminPath === "/admin/dashboard") {
      return <AdminDashboard onLogout={handleLogout} />;
    }

    return (
      <AdminLogin
        onLogin={() => navigateAdmin("/admin/dashboard")}
      />
    );
  }

  /* =====================================================
     AFFICHAGE D'UNE SALLE
  ===================================================== */

  if (selectedRoom) {
    return (
      <RoomPage
        room={selectedRoom}
        onBack={() => setSelectedRoom(null)}
      />
    );
  }

  /* =====================================================
     PAGE PRINCIPALE DU MUSÉE
  ===================================================== */

  return (
    <div className={`museum ${introDone ? "is-ready" : ""}`}>
      {playIntro && !introDone && (
        <IntroLoader onDone={() => setIntroDone(true)} />
      )}

      <ScrollProgress />

      {/* NAVIGATION */}

      <header className="navbar">
        <a href="#accueil" className="logo">
          MÉMOIRE<span>2046</span>
        </a>

        <nav>
          <a href="#accueil">Accueil</a>
          <a href="#histoire">Notre histoire</a>
          <a href="#explorer">Explorer</a>
          <a href="#salles">Les salles</a>
          <a href="#apropos">À propos</a>
        </nav>

        <div className="navbar-actions">
          <a
            href="/admin"
            className="nav-button"
            onClick={(event) => {
              event.preventDefault();
              navigateAdmin("/admin");
            }}
          >
            Administration
          </a>

          <a href="#salles" className="nav-button">
            Visiter le musée
          </a>
        </div>
      </header>

      {/* ACCUEIL */}

      <main
        id="accueil"
        className={`hero ${introDone ? "hero-ready" : ""}`}
      >
        <Starfield />

        <div className="hero-content">

          <div className="eyebrow">
            <span className="live-dot"></span>
            UN VOYAGE À TRAVERS LE TEMPS
          </div>

          <h1>
            <span className="line">
              <span className="line-inner">Le futur a</span>
            </span>
            <span className="line">
              <span className="line-inner">
                <span className="accent">une mémoire.</span>
              </span>
            </span>
          </h1>

          <p className="hero-description">
            De 2006 à 2046, découvrez les grandes réalisations
            de l'humanité. Des inventions qui ont changé le monde
            aux idées qui dessinent notre avenir.
          </p>

          <div className="hero-buttons">
            <a href="#explorer" className="primary-button">
              Explorer le musée <span>→</span>
            </a>

            <a href="#histoire" className="secondary-button">
              Découvrir notre histoire
            </a>
          </div>

          <div className="hero-info">
            <div>
              <strong>
                <CountUp to={40} start={introDone} delay={900} />
              </strong>
              <span>Années d'histoire</span>
            </div>

            <div>
              <strong>
                2006 —{" "}
                <CountUp
                  from={2006}
                  to={2046}
                  start={introDone}
                  delay={900}
                  duration={2000}
                />
              </strong>
              <span>Un voyage dans le temps</span>
            </div>

            <div>
              <strong>1</strong>
              <span>Humanité, mille histoires</span>
            </div>
          </div>
        </div>

        {/* PLANÈTE ANIMÉE */}

        <div className="hero-visual">
          <div className="orbit orbit-one">
            <span className="satellite"></span>
          </div>
          <div className="orbit orbit-two">
            <span className="satellite"></span>
            <span className="satellite"></span>
          </div>

          <div className="planet">
            <div className="planet-glow"></div>
          </div>

          <div className="floating-card card-top">
            <span>✦</span>
            MÉMOIRE DU PASSÉ
          </div>

          <div className="floating-card card-bottom">
            <span>2046</span>
            IMAGINER DEMAIN
          </div>
        </div>

        <div className="scroll-indicator">
          <span></span>
          DÉFILER POUR EXPLORER
        </div>
      </main>

      {/* RECHERCHE DU MUSÉE */}

      <section className="museum-search-section">
        <div className="museum-search-content">
          <span className="section-label">
            EXPLORATION INTELLIGENTE
          </span>

          <h2>
            Que souhaitez-vous <span>découvrir ?</span>
          </h2>

          <p>
            Recherchez une invention, une découverte, une date
            ou un sujet parmi les cinq salles du musée.
          </p>

          <div className="museum-search-box">
            <span className="search-icon">⌕</span>

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setShowAllResults(false);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setSearchQuery("");
                }
              }}
              placeholder="Exemple : James Webb, climat, 2021..."
              aria-label="Rechercher dans le musée"
            />

            {searchQuery && (
              <button
                className="clear-search"
                onClick={() => setSearchQuery("")}
                aria-label="Effacer la recherche"
              >
                ×
              </button>
            )}
          </div>

          {searchQuery.trim() && (
            <div className="museum-search-results">
              <div className="search-results-heading">
                <span>RÉSULTATS DE RECHERCHE</span>
                <strong>
                  {filteredResults.length} résultat(s)
                </strong>
              </div>

              {filteredResults.length > 0 ? (
                <>
                  <div className="search-results-list">
                    {visibleResults.map((result, index) => (
                      <button
                        className="search-result"
                        key={`${result.title}-${index}`}
                        onClick={() => openRoom(result.room)}
                      >
                        <span className="search-result-icon">
                          {result.icon}
                        </span>

                        <span className="search-result-info">
                          <strong>{result.title}</strong>
                          <small>
                            {result.number} · {result.category}
                          </small>
                        </span>

                        <span className="search-result-year">
                          {result.year}
                        </span>

                        <span className="search-result-arrow">
                          →
                        </span>
                      </button>
                    ))}
                  </div>

                  {filteredResults.length > 8 && (
                    <button
                      className="show-more-results"
                      onClick={() =>
                        setShowAllResults(!showAllResults)
                      }
                    >
                      {showAllResults
                        ? "Afficher moins ↑"
                        : `Afficher les ${filteredResults.length - 8} autres résultats ↓`}
                    </button>
                  )}
                </>
              ) : (
                <div className="no-search-results">
                  <span>🔎</span>
                  <h3>Aucun résultat trouvé</h3>
                  <p>
                    Essayez un autre mot, une autre date ou un autre thème.
                  </p>
                </div>
              )}
            </div>
          )}

          {!searchQuery.trim() && (
            <div className="search-suggestions">
              <span>Essayez :</span>

              {["Climat", "James Webb", "CRISPR", "Robotique", "2021"].map(
                (suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setSearchQuery(suggestion)}
                  >
                    {suggestion}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </section>

      {/* PRÉSENTATION */}

      <section id="histoire" className="intro-section reveal">
        <span className="section-label">NOTRE MISSION</span>

        <h2>
          Quarante années qui ont
          <span> changé l'humanité.</span>
        </h2>

        <p>
          Chaque invention raconte une histoire. Chaque découverte
          ouvre une nouvelle possibilité. MÉMOIRE 2046 vous invite
          à parcourir les réalisations humaines, à comprendre le
          présent et à imaginer le futur.
        </p>

        <a href="#explorer" className="text-link">
          Commencer le voyage →
        </a>
      </section>

      {/* EXPLORATION DU TEMPS */}

      <section id="explorer" className="explore-section">
        <div className="section-heading reveal">
          <span className="section-label">
            COMMENCEZ VOTRE VOYAGE
          </span>

          <h2>Le musée vous attend.</h2>

          <p>
            Parcourez les réalisations du passé et imaginez
            les possibilités de demain.
          </p>
        </div>

        <div className="periods">
          <article className="period-card reveal">
            <span className="period-number">01 / PASSÉ</span>

            <div className="period-icon">⌛</div>

            <h3>2006 — 2026</h3>

            <p>
              Revivez les inventions, les découvertes et les
              innovations qui ont marqué notre histoire.
            </p>

            <a href="#salles" className="card-link">
              Explorer le passé →
            </a>
          </article>

          <article className="period-card future-card reveal">
            <span className="period-number">02 / FUTUR</span>

            <div className="period-icon">✧</div>

            <h3>2027 — 2046</h3>

            <p>
              Explorez des scénarios et des visions possibles
              pour l'avenir de l'humanité.
            </p>

            <a href="#salles" className="card-link">
              Imaginer demain →
            </a>
          </article>
        </div>
      </section>

      {/* SALLES THÉMATIQUES */}

      <section id="salles" className="rooms-section">
        <div className="rooms-heading reveal">
          <span className="section-label">
            EXPLOREZ NOS UNIVERS
          </span>

          <h2>
            Un monde de <span>découvertes.</span>
          </h2>

          <p>
            Chaque salle vous ouvre les portes d'un univers
            fascinant. Explorez les idées, les inventions et
            les histoires qui ont façonné notre humanité.
          </p>
        </div>

        <div className="rooms-grid">
          {rooms.map((room, index) => (
            <article
              className="room-card reveal"
              key={room.number}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="room-top">
                <div className="room-icon">{room.icon}</div>

                <span className="room-number">
                  {room.number}
                </span>
              </div>

              <h3>{room.title}</h3>

              <p>{room.description}</p>

              <button
                className="room-link"
                onClick={() => setSelectedRoom(room)}
              >
                Découvrir la salle <span>→</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* PIED DE PAGE */}

      <footer id="apropos">
        <a href="#accueil" className="logo">
          MÉMOIRE<span>2046</span>
        </a>

        <p>
          Le passé nous inspire. Le futur nous appartient.
        </p>

        <div className="footer-line"></div>

        <small>
          © 2026 MÉMOIRE 2046 — Musée numérique de l'humanité
        </small>
      </footer>
    </div>
  );
}

export default App;
