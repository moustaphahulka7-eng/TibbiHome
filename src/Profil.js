
import React, { Component } from "react";
import { Link, useNavigate } from "react-router-dom";

class ProfilClass extends Component {
  constructor(props) {
    super(props);

    let professionnelEnregistre = null;
    let rechercheEnregistree = {};

    try {
      professionnelEnregistre = JSON.parse(
        localStorage.getItem("tibbiProfessionnel") || "null"
      );

      rechercheEnregistree = JSON.parse(
        localStorage.getItem("tibbiRecherche") || "{}"
      );
    } catch (error) {
      professionnelEnregistre = null;
      rechercheEnregistree = {};
    }

    // Profil par défaut si aucun infirmier n'a été sélectionné
    const professionnelParDefaut = {
      id: 1,
      nom: "Mohamed",
      initiale: "M",
      specialite: "Infirmier polyvalent",
      age: 29,
      ville: "Laâyoune",
      note: 4.8,
      avis: 12,
      quartiers: [
        "Maatallah",
        "25 Mars",
        "Centre-ville",
        "Al Wahda",
        "El Qods"
      ],
      soins: [
        "Consultation à domicile",
        "Pansement",
        "Injection",
        "Prise de sang",
        "Perfusion"
      ],
      disponibilites: ["Aujourd'hui", "Cette semaine"],
      horaires: ["10:00", "14:00", "16:00"],
      prix: {
        "Consultation à domicile": 150,
        "Pansement": 100,
        "Injection": 80,
        "Prise de sang": 120,
        "Perfusion": 170
      }
    };

    // Récupération du professionnel sélectionné
    const professionnel =
      professionnelEnregistre &&
      professionnelEnregistre.id
        ? professionnelEnregistre
        : professionnelParDefaut;

    // Informations complémentaires de démonstration
    const descriptions = {
      1: "Mohamed propose différents soins infirmiers à domicile à Laâyoune. Il accompagne les patients pour les soins courants, les pansements, les injections et le suivi à domicile.",
      2: "Youssef propose des soins infirmiers généraux à domicile à Casablanca, notamment les pansements, les injections et la surveillance de la santé.",
      3: "Yahya est spécialisé dans les soins post-opératoires à domicile à Rabat, notamment le suivi des plaies et les soins après une intervention.",
      4: "Hamza propose des soins à domicile à Marrakech, avec une spécialisation dans les pansements et les injections.",
      5: "Amine propose des prestations de prélèvements et de soins infirmiers à domicile à Agadir.",
      6: "Anas propose un accompagnement infirmier à domicile à Tanger, notamment pour les personnes âgées.",
      7: "Mehdi propose des soins infirmiers à domicile à Fès, notamment les perfusions et les injections.",
      8: "Ayoub propose des soins infirmiers généraux à domicile à Oujda.",
      9: "Rachid propose des soins post-opératoires et le suivi des plaies à domicile à Meknès.",
      10: "Ismail propose des pansements et des injections à domicile à Dakhla."
    };

    const typeSoinEnregistre =
      professionnelEnregistre?.typeSoin ||
      rechercheEnregistree.typeSoin ||
      "Consultation à domicile";

    const typeSoin =
      typeSoinEnregistre === "Tous les soins" ||
      !professionnel.soins?.includes(typeSoinEnregistre)
        ? professionnel.soins?.[0] || "Consultation à domicile"
        : typeSoinEnregistre;

    this.state = {
      professionnel,
      typeSoin,
      disponibiliteSelectionnee:
        professionnel.horaires?.[0] || "",
      dateReservation: "2026-12-21",
      quartier:
        professionnelEnregistre?.quartier ||
        rechercheEnregistree.quartier ||
        "",
      description:
        descriptions[professionnel.id] ||
        "Ce professionnel propose des soins infirmiers à domicile.",
      message: ""
    };
  }

  handleDisponibilite = (event) => {
    this.setState({
      disponibiliteSelectionnee: event.target.value,
      message: ""
    });
  };

  handleTypeSoin = (event) => {
    this.setState({
      typeSoin: event.target.value,
      message: ""
    });
  };

  handleReservation = () => {
    const professionnel = this.state.professionnel;

    if (!this.state.disponibiliteSelectionnee) {
      this.setState({
        message: "Veuillez choisir un horaire."
      });
      return;
    }

    const prix =
      professionnel.prix?.[this.state.typeSoin] ?? null;

    const selection = {
      professionnel: professionnel.nom,
      professionnelId: professionnel.id,
      ville: professionnel.ville,
      date: this.state.dateReservation,
      heure: this.state.disponibiliteSelectionnee,
      typeSoin: this.state.typeSoin,
      quartier: this.state.quartier,
      prix
    };

    localStorage.setItem(
      "tibbiSelection",
      JSON.stringify(selection)
    );

    this.props.navigate("/reservation");
  };

  render() {
    const professionnel = this.state.professionnel;

    const prix =
      professionnel.prix?.[this.state.typeSoin];

    return (
      <div className="app">

        <header className="navbar">
          <div className="logo">TibbiHome</div>

          <nav className="nav-links">
            <Link to="/accueil">Accueil</Link>

            <Link to="/professionnels">
              Professionnels
            </Link>

            <Link to="/rendez-vous">
              Mes rendez-vous
            </Link>
          </nav>

          <div className="user">
            <span>Moustapha</span>
            <div className="user-avatar">M</div>
          </div>
        </header>

        <main className="profile-container">

          {/* INFORMATIONS DU PROFESSIONNEL */}
          <section className="profile-card">

            <div className="profile-avatar">
              {professionnel.initiale}
            </div>

            <div className="profile-info">

              <h1>{professionnel.nom}</h1>

              <p className="profile-job">
                {professionnel.specialite}
              </p>

              <p>
                {professionnel.age} ans · {professionnel.ville}
              </p>

              <p>
                ⭐ {professionnel.note}/5 (
                {professionnel.avis} avis)
              </p>

              <span className="verified-badge">
                Profil de démonstration
              </span>

            </div>
          </section>

          {/* SOIN SÉLECTIONNÉ */}
          <section className="profile-section">

            <h2>Votre soin</h2>

            <div className="filter-group">
              <label htmlFor="typeSoin">
                Choisir le type de soin
              </label>

              <select
                id="typeSoin"
                value={this.state.typeSoin}
                onChange={this.handleTypeSoin}
              >
                {professionnel.soins?.map((soin) => (
                  <option key={soin} value={soin}>
                    {soin}
                  </option>
                ))}
              </select>
            </div>

            <p>
              <strong>Tarif :</strong>{" "}
              {prix !== undefined
                ? `${prix} DH`
                : "À confirmer"}
            </p>

          </section>

          {/* QUARTIER */}
          <section className="profile-section">

            <h2>Zone d'intervention</h2>

            <p>
              <strong>Ville :</strong> {professionnel.ville}
            </p>

            <p>
              <strong>Quartier demandé :</strong>{" "}
              {this.state.quartier || "À préciser"}
            </p>

            <p>
              <strong>Quartiers desservis :</strong>{" "}
              {professionnel.quartiers?.join(", ")}
            </p>

          </section>

          {/* DISPONIBILITÉS */}
          <section className="profile-section">

            <h2>Disponibilités proposées</h2>

            <p>Choisissez un horaire :</p>

            <div className="availability-options">

              {professionnel.horaires?.map((heure) => (
                <label
                  className="availability-option"
                  key={heure}
                >

                  <input
                    type="radio"
                    name="disponibilite"
                    value={heure}
                    checked={
                      this.state.disponibiliteSelectionnee === heure
                    }
                    onChange={this.handleDisponibilite}
                  />

                  {heure}

                </label>
              ))}

            </div>

            <p>
              <strong>Date proposée :</strong> 21/12/2026
            </p>

          </section>

          {/* PRÉSENTATION */}
          <section className="profile-section">

            <h2>À propos</h2>

            <p className="profile-description">
              {this.state.description}
            </p>

          </section>

          {/* TARIFS */}
          <section className="profile-section">

            <h2>Tarifs des soins</h2>

            <div className="price-list">

              {Object.entries(professionnel.prix || {}).map(
                ([soin, tarif]) => (
                  <div key={soin}>
                    <span>{soin}</span>
                    <strong>{tarif} DH</strong>
                  </div>
                )
              )}

            </div>

          </section>

          {/* CONTACT */}
          <section className="profile-section">

            <h2>Contact</h2>

            <p className="profile-phone">
              Coordonnées : non renseignées
            </p>

          </section>

          {/* RÉSERVATION */}
          <div className="profile-reservation">

            {this.state.message && (
              <p className="search-message">
                {this.state.message}
              </p>
            )}

            <button
              type="button"
              className="primary-button"
              onClick={this.handleReservation}
            >
              Réserver ce professionnel
            </button>

          </div>

          <div className="emergency">
            En cas d’urgence, appelez le 15.
          </div>

        </main>
      </div>
    );
  }
}

function Profil(props) {
  const navigate = useNavigate();

  return (
    <ProfilClass
      {...props}
      navigate={navigate}
    />
  );
}

export default Profil;
