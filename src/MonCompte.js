
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function MonCompte() {
  const navigate = useNavigate();
  const [utilisateur, setUtilisateur] = useState(null);

  useEffect(() => {
    const session = localStorage.getItem("tibbiUtilisateurConnecte");

    if (!session) {
      navigate("/");
      return;
    }

    try {
      const compte = JSON.parse(session);

      if (!compte || !compte.id) {
        navigate("/");
        return;
      }

      setUtilisateur(compte);
    } catch (error) {
      localStorage.removeItem("tibbiUtilisateurConnecte");
      navigate("/");
    }
  }, [navigate]);

  const supprimerCompte = () => {
    const confirmation = window.confirm(
      "Attention ! Voulez-vous vraiment supprimer définitivement votre compte TibbiHome ? Cette action est irréversible."
    );

    if (!confirmation || !utilisateur) {
      return;
    }

    try {
      const utilisateurs = JSON.parse(
        localStorage.getItem("tibbiUtilisateurs") || "[]"
      );

      const utilisateursMisAJour = utilisateurs.filter((compte) => {
        if (compte.id !== undefined && utilisateur.id !== undefined) {
          return String(compte.id) !== String(utilisateur.id);
        }

        return (
          compte.email?.toLowerCase() !==
          utilisateur.email?.toLowerCase()
        );
      });

      localStorage.setItem(
        "tibbiUtilisateurs",
        JSON.stringify(utilisateursMisAJour)
      );

      localStorage.removeItem("tibbiUtilisateurConnecte");

      alert("Votre compte a été supprimé avec succès.");

      navigate("/");
    } catch (error) {
      alert("Une erreur est survenue pendant la suppression du compte.");
    }
  };

  if (!utilisateur) {
    return null;
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <Link
          to={
            utilisateur.role === "infirmier"
              ? "/espace-infirmier"
              : "/accueil"
          }
          style={styles.back}
        >
          ← Retour à mon espace
        </Link>

        <div style={styles.card}>
          <div style={styles.icon}>👤</div>

          <h1 style={styles.title}>Mon compte</h1>

          <p style={styles.description}>
            Consultez les informations de votre compte TibbiHome.
          </p>

          <div style={styles.info}>
            <p>
              <strong>Nom :</strong> {utilisateur.nom}
            </p>

            <p>
              <strong>Email :</strong> {utilisateur.email}
            </p>

            <p>
              <strong>Téléphone :</strong>{" "}
              {utilisateur.telephone || "Non renseigné"}
            </p>

            <p>
              <strong>Ville :</strong>{" "}
              {utilisateur.ville || "Non renseignée"}
            </p>

            <p>
              <strong>Type de compte :</strong>{" "}
              {utilisateur.role === "infirmier"
                ? "Infirmier"
                : "Patient"}
            </p>
          </div>

          <div style={styles.warning}>
            <strong>Attention</strong>
            <p>
              La suppression de votre compte est définitive.
              Votre profil ne sera plus disponible sur TibbiHome.
            </p>
          </div>

          <button
            onClick={supprimerCompte}
            style={styles.deleteButton}
          >
            Supprimer définitivement mon compte
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#F0F7F6",
    fontFamily: "Arial, sans-serif",
    padding: "40px 20px"
  },

  container: {
    maxWidth: "650px",
    margin: "auto"
  },

  back: {
    display: "inline-block",
    color: "#087F8C",
    textDecoration: "none",
    marginBottom: "20px",
    fontWeight: "bold"
  },

  card: {
    background: "white",
    borderRadius: "12px",
    padding: "30px",
    border: "1px solid #D7E2E0",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
  },

  icon: {
    fontSize: "35px",
    textAlign: "center"
  },

  title: {
    color: "#164E57",
    textAlign: "center",
    marginBottom: "10px"
  },

  description: {
    color: "#647579",
    textAlign: "center",
    fontSize: "14px",
    marginBottom: "25px"
  },

  info: {
    background: "#F5F9F8",
    borderRadius: "8px",
    padding: "15px",
    color: "#263640",
    lineHeight: "1.8",
    fontSize: "14px"
  },

  warning: {
    background: "#FFF4F2",
    border: "1px solid #F2D1CC",
    color: "#9B3830",
    borderRadius: "8px",
    padding: "15px",
    marginTop: "20px",
    fontSize: "13px"
  },

  deleteButton: {
    width: "100%",
    padding: "13px",
    marginTop: "22px",
    background: "#C0392B",
    color: "white",
    border: "none",
    borderRadius: "7px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "14px"
  }
};

export default MonCompte;
