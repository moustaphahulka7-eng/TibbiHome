
import React, { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";

function lireStockage(cle, valeurParDefaut) {
  try {
    const donnees = JSON.parse(localStorage.getItem(cle) || "null");
    return donnees === null ? valeurParDefaut : donnees;
  } catch (error) {
    return valeurParDefaut;
  }
}

function EspaceInfirmier() {
  const navigate = useNavigate();

  const [utilisateur, setUtilisateur] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [pageActive, setPageActive] = useState("dashboard");
  const [chargement, setChargement] = useState(true);

  // Charger le compte et les réservations de l'infirmier
  useEffect(() => {
    const session = lireStockage("tibbiUtilisateurConnecte", null);

    if (!session) {
      setChargement(false);
      return;
    }

    setUtilisateur(session);

    const toutesReservations = lireStockage("tibbiRendezVous", []);

    const mesReservations = toutesReservations.filter((reservation) => {
      const memeId =
        reservation.infirmierId != null &&
        String(reservation.infirmierId) === String(session.id);

      const memeEmail =
        reservation.infirmierEmail &&
        reservation.infirmierEmail.toLowerCase() ===
          (session.email || "").toLowerCase();

      return memeId || memeEmail;
    });

    setReservations(mesReservations);
    setChargement(false);
  }, []);

  // Déconnexion
  const handleDeconnexion = () => {
    localStorage.removeItem("tibbiUtilisateurConnecte");
    navigate("/", { replace: true });
  };

  // Modifier le statut d'une réservation
  const changerStatut = (id, nouveauStatut) => {
    const toutesReservations = lireStockage("tibbiRendezVous", []);

    const reservationsModifiees = toutesReservations.map((reservation) => {
      if (String(reservation.id) === String(id)) {
        return {
          ...reservation,
          statut: nouveauStatut
        };
      }

      return reservation;
    });

    localStorage.setItem(
      "tibbiRendezVous",
      JSON.stringify(reservationsModifiees)
    );

    const anciennesReservations = lireStockage("tibbiReservations", null);

    if (Array.isArray(anciennesReservations)) {
      const anciennesModifiees = anciennesReservations.map((reservation) => {
        if (String(reservation.id) === String(id)) {
          return {
            ...reservation,
            statut: nouveauStatut
          };
        }

        return reservation;
      });

      localStorage.setItem(
        "tibbiReservations",
        JSON.stringify(anciennesModifiees)
      );
    }

    setReservations((anciennes) =>
      anciennes.map((reservation) =>
        String(reservation.id) === String(id)
          ? { ...reservation, statut: nouveauStatut }
          : reservation
      )
    );

    alert(
      nouveauStatut === "Accepté"
        ? "La réservation a été acceptée."
        : "La réservation a été refusée."
    );
  };

  if (chargement) {
    return (
      <div style={styles.loading}>
        Chargement de votre espace professionnel...
      </div>
    );
  }

  if (!utilisateur) {
    return <Navigate to="/" replace />;
  }

  if (utilisateur.role !== "infirmier") {
    return <Navigate to="/accueil" replace />;
  }

  // Calcul des données
  const demandes = reservations.filter(
    (r) => r.statut === "Demande envoyée"
  );

  const rendezVous = reservations.filter(
    (r) => r.statut === "Accepté" || r.statut === "Confirmé"
  );

  const patientsMap = new Map();

  reservations
    .filter((r) => r.statut !== "Refusé")
    .forEach((reservation) => {
      const cle =
        reservation.patientEmail ||
        reservation.patient ||
        "patient-inconnu";

      if (!patientsMap.has(cle)) {
        patientsMap.set(cle, reservation);
      }
    });

  const patients = Array.from(patientsMap.values());

  // Affichage du contenu selon le menu choisi
  const afficherContenu = () => {
    if (pageActive === "dashboard") {
      return (
        <>
          <section style={styles.welcome}>
            <div>
              <h1>Bonjour, {utilisateur.nom} !</h1>
              <p>
                Bienvenue dans votre espace professionnel TibbiHome.
                Consultez vos demandes et suivez vos patients.
              </p>
            </div>

            <div style={styles.welcomeIcon}>✚</div>
          </section>

          <section style={styles.stats}>
            <div style={styles.statCard}>
              <div style={styles.statIcon}>▤</div>
              <p>Demandes reçues</p>
              <h2>{demandes.length}</h2>
            </div>

            <div style={styles.statCard}>
              <div style={styles.statIcon}>▣</div>
              <p>Rendez-vous confirmés</p>
              <h2>{rendezVous.length}</h2>
            </div>

            <div style={styles.statCard}>
              <div style={styles.statIcon}>♙</div>
              <p>Patients</p>
              <h2>{patients.length}</h2>
            </div>

            <div style={styles.statCard}>
              <div style={styles.statIcon}>◷</div>
              <p>Total des demandes</p>
              <h2>{reservations.length}</h2>
            </div>
          </section>

          <section style={styles.section} className="nurse-section">
            <div style={styles.sectionHeader}>
              <div>
                <h2>Dernières demandes</h2>
                <p>Les dernières réservations reçues.</p>
              </div>

              <button
                style={styles.smallButton}
                onClick={() => setPageActive("demandes")}
              >
                Voir tout
              </button>
            </div>

            {reservations.length === 0 ? (
              <div style={styles.empty}>
                <div style={styles.emptyIcon}>▤</div>
                <h3>Aucune demande pour le moment</h3>
                <p>
                  Les demandes destinées à votre compte apparaîtront ici.
                </p>
              </div>
            ) : (
              <div style={styles.reservationList}>
                {[...reservations].reverse().slice(0, 3).map((r) => (
                  <div key={r.id} style={styles.reservationCard}>
                    <div style={styles.patientAvatar}>
                      {r.patient?.charAt(0)?.toUpperCase() || "P"}
                    </div>

                    <div style={styles.reservationInfo}>
                      <h3>{r.patient || "Patient"}</h3>
                      <p>
                        <strong>Soins :</strong> {r.service || "Non précisé"}
                      </p>
                      <p>
                        <strong>Date :</strong> {r.date || "Non précisée"}
                      </p>
                      <p>
                        <strong>Heure :</strong> {r.heure || "Non précisée"}
                      </p>
                    </div>

                    <span style={styles.status}>
                      {r.statut || "En attente"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      );
    }

    if (pageActive === "demandes") {
      return (
        <section style={styles.section} className="nurse-section">
          <div style={styles.sectionHeader}>
            <div>
              <h2>Demandes de réservation</h2>
              <p>Acceptez ou refusez les demandes de vos patients.</p>
            </div>

            <span style={styles.count}>
              {demandes.length} demande(s)
            </span>
          </div>

          {demandes.length === 0 ? (
            <div style={styles.empty}>
              <div style={styles.emptyIcon}>▤</div>
              <h3>Aucune nouvelle demande</h3>
              <p>
                Vous n'avez actuellement aucune demande en attente.
              </p>
            </div>
          ) : (
            <div style={styles.reservationList}>
              {demandes.map((r) => (
                <div key={r.id} style={styles.reservationCard}>
                  <div style={styles.patientAvatar}>
                    {r.patient?.charAt(0)?.toUpperCase() || "P"}
                  </div>

                  <div style={styles.reservationInfo}>
                    <h3>{r.patient || "Patient"}</h3>
                    <p>
                      <strong>Soins :</strong> {r.service || "Non précisé"}
                    </p>
                    <p>
                      <strong>Date :</strong> {r.date || "Non précisée"}
                    </p>
                    <p>
                      <strong>Heure :</strong> {r.heure || "Non précisée"}
                    </p>
                    <p>
                      <strong>Ville :</strong> {r.ville || "Non précisée"}
                    </p>
                    <p>
                      <strong>Téléphone :</strong> {r.telephone || "Non précisé"}
                    </p>
                    <p>
                      <strong>Adresse :</strong> {r.adresse || "Non précisée"}
                    </p>
                    <p>
                      <strong>Motif :</strong> {r.motif || "Non précisé"}
                    </p>
                    <p>
                      <strong>Prix :</strong>{" "}
                      {r.prix != null ? `${r.prix} DH` : "Non précisé"}
                    </p>

                    <div style={styles.actions}>
                      <button
                        style={styles.acceptButton}
                        onClick={() => changerStatut(r.id, "Accepté")}
                      >
                        ✓ Accepter
                      </button>

                      <button
                        style={styles.rejectButton}
                        onClick={() => changerStatut(r.id, "Refusé")}
                      >
                        ✕ Refuser
                      </button>
                    </div>
                  </div>

                  <span style={styles.pendingStatus}>En attente</span>
                </div>
              ))}
            </div>
          )}
        </section>
      );
    }

    if (pageActive === "rendezvous") {
      return (
        <section style={styles.section} className="nurse-section">
          <div style={styles.sectionHeader}>
            <div>
              <h2>Mes rendez-vous</h2>
              <p>Les réservations que vous avez acceptées.</p>
            </div>

            <span style={styles.count}>
              {rendezVous.length} rendez-vous
            </span>
          </div>

          {rendezVous.length === 0 ? (
            <div style={styles.empty}>
              <div style={styles.emptyIcon}>▣</div>
              <h3>Aucun rendez-vous confirmé</h3>
              <p>
                Les demandes que vous acceptez apparaîtront ici.
              </p>
            </div>
          ) : (
            <div style={styles.reservationList}>
              {rendezVous.map((r) => (
                <div key={r.id} style={styles.reservationCard}>
                  <div style={styles.patientAvatar}>
                    {r.patient?.charAt(0)?.toUpperCase() || "P"}
                  </div>

                  <div style={styles.reservationInfo}>
                    <h3>{r.patient || "Patient"}</h3>
                    <p>
                      <strong>Soins :</strong> {r.service || "Non précisé"}
                    </p>
                    <p>
                      <strong>Date :</strong> {r.date || "Non précisée"}
                    </p>
                    <p>
                      <strong>Heure :</strong> {r.heure || "Non précisée"}
                    </p>
                    <p>
                      <strong>Téléphone :</strong> {r.telephone || "Non précisé"}
                    </p>
                    <p>
                      <strong>Adresse :</strong> {r.adresse || "Non précisée"}
                    </p>
                    <p>
                      <strong>Prix :</strong>{" "}
                      {r.prix != null ? `${r.prix} DH` : "Non précisé"}
                    </p>
                  </div>

                  <span style={styles.acceptedStatus}>{r.statut}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      );
    }

    if (pageActive === "patients") {
      return (
        <section style={styles.section} className="nurse-section">
          <div style={styles.sectionHeader}>
            <div>
              <h2>Mes patients</h2>
              <p>
                Les patients ayant effectué une réservation auprès de vous.
              </p>
            </div>

            <span style={styles.count}>
              {patients.length} patient(s)
            </span>
          </div>

          {patients.length === 0 ? (
            <div style={styles.empty}>
              <div style={styles.emptyIcon}>♙</div>
              <h3>Aucun patient pour le moment</h3>
              <p>
                Les patients apparaîtront ici après leurs demandes de réservation.
              </p>
            </div>
          ) : (
            <div style={styles.patientList}>
              {patients.map((r, index) => (
                <div key={index} style={styles.patientCard}>
                  <div style={styles.patientAvatar}>
                    {r.patient?.charAt(0)?.toUpperCase() || "P"}
                  </div>

                  <div style={styles.patientDetails}>
                    <h3>{r.patient || "Patient"}</h3>
                    <p>
                      <strong>Email :</strong>{" "}
                      {r.patientEmail || "Non renseigné"}
                    </p>
                    <p>
                      <strong>Téléphone :</strong>{" "}
                      {r.telephone || "Non renseigné"}
                    </p>
                    <p>
                      <strong>Ville :</strong> {r.ville || "Non renseignée"}
                    </p>
                    <p>
                      <strong>Dernier soin demandé :</strong>{" "}
                      {r.service || "Non précisé"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      );
    }

    return null;
  };

  // Menu latéral
  const menu = [
    { id: "dashboard", icon: "▦", label: "Tableau de bord" },
    { id: "demandes", icon: "▤", label: "Demandes de réservation" },
    { id: "rendezvous", icon: "▣", label: "Mes rendez-vous" },
    { id: "patients", icon: "♙", label: "Mes patients" }
  ];

  const titres = {
    dashboard: "Tableau de bord",
    demandes: "Demandes de réservation",
    rendezvous: "Mes rendez-vous",
    patients: "Mes patients"
  };

  return (
    <div style={styles.page} className="nurse-page">
      <style>{`
        * {
          box-sizing: border-box;
        }

        .nurse-menu-button {
          width: 100%;
          border: none;
          text-align: left;
          font-family: Arial, sans-serif;
          font-size: 14px;
          cursor: pointer;
          transition: 0.2s;
        }

        .nurse-menu-button:hover {
          background: #EAF5F4 !important;
          color: #087F8C !important;
        }

        .nurse-action-button {
          transition: 0.2s;
        }

        .nurse-action-button:hover {
          opacity: 0.85;
          transform: translateY(-1px);
        }

        @media (max-width: 850px) {
          .nurse-page {
            flex-direction: column !important;
            width: 100%;
          }

          .nurse-sidebar {
            width: 100% !important;
            padding: 14px 12px !important;
            flex-shrink: 0;
          }

          .nurse-menu {
            margin-top: 12px !important;
            display: flex !important;
            flex-direction: row;
            gap: 8px;
            overflow-x: auto;
            overflow-y: hidden;
            padding-bottom: 8px;
            -webkit-overflow-scrolling: touch;
          }

          .nurse-menu-title {
            display: none;
          }

          .nurse-menu-button {
            width: auto !important;
            min-height: 44px;
            white-space: nowrap;
            flex-shrink: 0;
            margin-bottom: 0 !important;
            padding: 12px !important;
          }

          .nurse-sidebar-bottom {
            margin-top: 10px;
            padding-top: 12px !important;
          }

          .nurse-main {
            width: 100%;
            min-width: 0;
            padding: 20px !important;
          }

          .nurse-header {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 15px;
          }

          .nurse-section {
            width: 100%;
          }
        }

        @media (max-width: 500px) {
          .nurse-main {
            padding: 12px !important;
          }

          .nurse-section {
            padding: 16px !important;
          }

          .nurse-header {
            gap: 12px !important;
          }

          .nurse-header h2 {
            font-size: 21px !important;
          }

          .nurse-header p {
            font-size: 13px !important;
            line-height: 1.5;
          }

          .nurse-sidebar {
            padding: 14px 10px !important;
          }

          .nurse-menu-button {
            font-size: 13px !important;
          }
        }
      `}</style>

      {/* MENU LATÉRAL */}
      <aside style={styles.sidebar} className="nurse-sidebar">
        <div>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>+</span>
            <span>TibbiHome</span>
          </div>

          <div style={styles.menu} className="nurse-menu">
            <p style={styles.menuTitle} className="nurse-menu-title">
              ESPACE PROFESSIONNEL
            </p>

            {menu.map((item) => (
              <button
                key={item.id}
                type="button"
                className="nurse-menu-button"
                style={
                  pageActive === item.id
                    ? styles.menuActive
                    : styles.menuItem
                }
                onClick={() => setPageActive(item.id)}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>

                {item.id === "demandes" && (
                  <span style={styles.menuBadge}>
                    {demandes.length}
                  </span>
                )}
              </button>
            ))}

            <button
              type="button"
              className="nurse-menu-button"
              style={styles.menuItem}
              onClick={() => navigate("/mon-compte")}
            >
              <span>👤</span>
              <span>Mon compte</span>
            </button>
          </div>
        </div>

        <div
          style={styles.sidebarBottom}
          className="nurse-sidebar-bottom"
        >
          <button
            style={styles.logoutButton}
            onClick={handleDeconnexion}
          >
            ↪ Déconnexion
          </button>
        </div>
      </aside>

      {/* CONTENU PRINCIPAL */}
      <main style={styles.main} className="nurse-main">
        <header style={styles.header} className="nurse-header">
          <div>
            <h2 style={styles.headerTitle}>
              {titres[pageActive]}
            </h2>

            <p style={styles.headerSubtitle}>
              Gérez votre activité professionnelle sur TibbiHome.
            </p>
          </div>

          <div style={styles.profile}>
            <div style={styles.avatar}>
              {utilisateur.nom?.charAt(0)?.toUpperCase() || "I"}
            </div>

            <div>
              <strong>{utilisateur.nom}</strong>
              <p style={styles.profileRole}>Espace infirmier</p>
            </div>
          </div>
        </header>

        {afficherContenu()}
      </main>
    </div>
  );
}

const styles = {
  loading: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#164E57",
    fontFamily: "Arial, sans-serif"
  },

  page: {
    display: "flex",
    minHeight: "100vh",
    background: "#F0F7F6",
    fontFamily: "Arial, sans-serif",
    color: "#164E57"
  },

  sidebar: {
    width: "250px",
    background: "#FFFFFF",
    padding: "28px 18px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    boxShadow: "2px 0 12px rgba(0,0,0,0.04)",
    boxSizing: "border-box",
    flexShrink: 0
  },

  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "23px",
    fontWeight: "bold",
    color: "#087F8C"
  },

  logoIcon: {
    background: "#087F8C",
    color: "#FFFFFF",
    width: "35px",
    height: "35px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "26px"
  },

  menu: {
    marginTop: "55px"
  },

  menuTitle: {
    fontSize: "11px",
    color: "#94A5A5",
    fontWeight: "bold",
    marginBottom: "20px"
  },

  menuActive: {
    background: "#EAF5F4",
    color: "#087F8C",
    padding: "14px",
    borderRadius: "10px",
    fontWeight: "bold",
    marginBottom: "10px",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  menuItem: {
    background: "transparent",
    padding: "14px",
    color: "#647579",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "8px",
    borderRadius: "10px"
  },

  menuBadge: {
    marginLeft: "auto",
    background: "#087F8C",
    color: "white",
    borderRadius: "20px",
    padding: "3px 8px",
    fontSize: "12px"
  },

  sidebarBottom: {
    borderTop: "1px solid #E1EBE9",
    paddingTop: "20px"
  },

  logoutButton: {
    width: "100%",
    padding: "13px",
    border: "none",
    background: "#FFF0F0",
    color: "#C64B4B",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px"
  },

  main: {
    flex: 1,
    padding: "30px 40px",
    minWidth: 0
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
    gap: "20px"
  },

  headerTitle: {
    margin: 0,
    fontSize: "25px"
  },

  headerSubtitle: {
    color: "#647579",
    marginTop: "8px"
  },

  profile: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "#FFFFFF",
    padding: "10px 15px",
    borderRadius: "12px"
  },

  avatar: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "#D9EFEC",
    color: "#087F8C",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    fontWeight: "bold",
    flexShrink: 0
  },

  profileRole: {
    margin: "5px 0 0",
    fontSize: "12px",
    color: "#647579"
  },

  welcome: {
    background: "#087F8C",
    color: "#FFFFFF",
    padding: "28px",
    borderRadius: "16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
    gap: "15px"
  },

  welcomeIcon: {
    fontSize: "55px",
    opacity: 0.7
  },

  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "18px",
    marginBottom: "30px"
  },

  statCard: {
    background: "#FFFFFF",
    padding: "22px",
    borderRadius: "14px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.03)"
  },

  statIcon: {
    color: "#087F8C",
    fontSize: "25px",
    marginBottom: "12px"
  },

  section: {
    background: "#FFFFFF",
    padding: "25px",
    borderRadius: "15px",
    marginBottom: "25px"
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    gap: "15px",
    flexWrap: "wrap"
  },

  count: {
    background: "#EAF5F4",
    color: "#087F8C",
    padding: "8px 12px",
    borderRadius: "20px",
    fontSize: "13px"
  },

  smallButton: {
    border: "none",
    background: "#EAF5F4",
    color: "#087F8C",
    padding: "9px 14px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  empty: {
    textAlign: "center",
    padding: "35px 15px",
    color: "#647579"
  },

  emptyIcon: {
    fontSize: "40px",
    color: "#087F8C"
  },

  reservationList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  reservationCard: {
    display: "flex",
    alignItems: "flex-start",
    gap: "15px",
    padding: "18px",
    border: "1px solid #E1EBE9",
    borderRadius: "12px",
    flexWrap: "wrap"
  },

  patientAvatar: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: "#EAF5F4",
    color: "#087F8C",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "19px",
    flexShrink: 0
  },

  reservationInfo: {
    flex: 1,
    minWidth: "180px"
  },

  status: {
    background: "#FFF5DD",
    color: "#A87918",
    padding: "7px 10px",
    borderRadius: "20px",
    fontSize: "12px"
  },

  pendingStatus: {
    background: "#FFF5DD",
    color: "#A87918",
    padding: "7px 10px",
    borderRadius: "20px",
    fontSize: "12px"
  },

  acceptedStatus: {
    background: "#EAF5F4",
    color: "#087F8C",
    padding: "7px 10px",
    borderRadius: "20px",
    fontSize: "12px"
  },

  actions: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginTop: "15px"
  },

  acceptButton: {
    background: "#087F8C",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 15px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  rejectButton: {
    background: "#FFF0F0",
    color: "#C64B4B",
    border: "none",
    borderRadius: "8px",
    padding: "10px 15px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  patientList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "15px"
  },

  patientCard: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    background: "#F8FBFA",
    padding: "16px",
    borderRadius: "12px",
    border: "1px solid #E1EBE9"
  },

  patientDetails: {
    minWidth: 0,
    flex: 1
  }
};

export default EspaceInfirmier;
