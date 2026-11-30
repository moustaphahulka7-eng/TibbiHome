
import React, { Component } from "react";
import { Link, useNavigate } from "react-router-dom";

class ReservationClass extends Component {
  constructor(props) {
    super(props);

    let recherche = {};
    let selection = {};
    let professionnel = {};
    let session = null;

    try {
      recherche = JSON.parse(
        localStorage.getItem("tibbiRecherche") || "{}"
      );

      selection = JSON.parse(
        localStorage.getItem("tibbiSelection") || "{}"
      );

      professionnel = JSON.parse(
        localStorage.getItem("tibbiProfessionnel") || "{}"
      );

      session = JSON.parse(
        localStorage.getItem("tibbiUtilisateurConnecte") || "null"
      );
    } catch (error) {
      recherche = {};
      selection = {};
      professionnel = {};
      session = null;
    }

    // Récupération du véritable compte infirmier sélectionné
    this.professionnel = {
      id: professionnel.id || null,

      infirmierId:
        professionnel.infirmierId ||
        selection.infirmierId ||
        null,

      infirmierEmail:
        professionnel.infirmierEmail ||
        selection.infirmierEmail ||
        "",

      nom:
        selection.professionnel ||
        professionnel.nom ||
        "Infirmier",

      specialite:
        professionnel.specialite ||
        "Infirmier en soins généraux",

      ville:
        selection.ville ||
        professionnel.ville ||
        "",

      soins:
        professionnel.soins || [
          "Consultation à domicile",
          "Pansement",
          "Injection",
          "Prise de sang"
        ],

      prix:
        professionnel.prix || {
          "Consultation à domicile": 150,
          "Pansement": 100,
          "Injection": 80,
          "Prise de sang": 120
        }
    };

    // Vérifier que le soin choisi existe chez cet infirmier
    let service =
      selection.typeSoin ||
      professionnel.typeSoin ||
      recherche.typeSoin ||
      "Consultation à domicile";

    if (
      service === "Tous les soins" ||
      !this.professionnel.soins.includes(service)
    ) {
      service = this.professionnel.soins[0];
    }

    // Date du jour au format YYYY-MM-DD
    const aujourdHui = new Date();
    const dateLocale =
      `${aujourdHui.getFullYear()}-${String(
        aujourdHui.getMonth() + 1
      ).padStart(2, "0")}-${String(
        aujourdHui.getDate()
      ).padStart(2, "0")}`;

    const date = selection.date || dateLocale;
    const heure = selection.heure || "10:00";

    const quartier =
      selection.quartier ||
      recherche.quartier ||
      "";

    const ville = this.professionnel.ville;

    const adresseInitiale = quartier
      ? `Quartier ${quartier}, ${ville}`
      : ville;

    this.state = {
      service,
      patient: session?.nom || "Patient",
      date,
      heure,
      adresse: adresseInitiale,
      telephone: session?.telephone || "",
      motif: "",
      quartier,
      message: ""
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;

    this.setState({
      [name]: value,
      message: ""
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    // Vérifier que le compte infirmier existe bien
    if (
      !this.professionnel.infirmierId ||
      !this.professionnel.infirmierEmail
    ) {
      this.setState({
        message:
          "Impossible d'envoyer la demande : le compte de l'infirmier sélectionné n'est pas correctement identifié. Retournez à la liste des professionnels et sélectionnez un infirmier inscrit."
      });
      return;
    }

    // Vérifier les informations du patient
    if (
      !this.state.patient.trim() ||
      !this.state.telephone.trim() ||
      !this.state.adresse.trim()
    ) {
      this.setState({
        message: "Veuillez remplir toutes les informations obligatoires."
      });
      return;
    }

    const prix =
      this.professionnel.prix[this.state.service] ?? null;

    // Récupérer le patient connecté
    let session = null;

    try {
      session = JSON.parse(
        localStorage.getItem("tibbiUtilisateurConnecte") || "null"
      );
    } catch (error) {
      session = null;
    }

    // Créer la réservation
    const reservation = {
      id: Date.now(),

      // Informations du véritable infirmier destinataire
      infirmierId: this.professionnel.infirmierId,
      infirmierEmail: this.professionnel.infirmierEmail,

      // Informations du professionnel
      professionnel: this.professionnel.nom,
      professionnelId: this.professionnel.id,
      specialite: this.professionnel.specialite,
      ville: this.professionnel.ville,

      // Informations du patient
      patient: this.state.patient.trim(),
      patientEmail: session?.email || "",

      // Informations du soin
      service: this.state.service,
      date: this.state.date,
      heure: this.state.heure,

      // Coordonnées
      adresse: this.state.adresse,
      quartier: this.state.quartier,
      telephone: this.state.telephone,
      motif: this.state.motif,

      // Paiement et statut
      prix,
      statut: "Demande envoyée",
      paiement: "Espèces à domicile"
    };

    // Enregistrer la dernière réservation
    localStorage.setItem(
      "tibbiReservation",
      JSON.stringify(reservation)
    );

    // Récupérer les anciennes réservations
    let rendezVous = [];

    try {
      rendezVous = JSON.parse(
        localStorage.getItem("tibbiRendezVous") || "[]"
      );

      if (!Array.isArray(rendezVous)) {
        rendezVous = [];
      }
    } catch (error) {
      rendezVous = [];
    }

    // Ajouter la nouvelle réservation
    rendezVous.push(reservation);

    // Enregistrer toute la liste
    localStorage.setItem(
      "tibbiRendezVous",
      JSON.stringify(rendezVous)
    );

    // Aller vers les rendez-vous du patient
    this.props.navigate("/rendez-vous");
  };

  render() {
    const total =
      this.professionnel.prix[this.state.service];

    const typesSoins = this.professionnel.soins;

    return (
      <div className="app">

        <header className="navbar">

          <div className="logo">
            TibbiHome
          </div>

          <nav className="nav-links">

            <Link to="/accueil">
              Accueil
            </Link>

            <Link to="/professionnels">
              Professionnels
            </Link>

            <Link to="/rendez-vous">
              Mes rendez-vous
            </Link>

          </nav>

          <div className="user">
            <span>{this.state.patient}</span>
            <div className="user-avatar">
              {this.state.patient.charAt(0).toUpperCase()}
            </div>
          </div>

        </header>

        <main className="reservation-container">

          <section className="reservation-heading">

            <h1>Demande de rendez-vous</h1>

            <p>
              Remplissez les informations pour réserver
              votre soin à domicile.
            </p>

          </section>

          {this.state.message && (
            <div className="search-message">
              {this.state.message}
            </div>
          )}

          <div className="reservation-layout">

            {/* FORMULAIRE */}
            <section className="reservation-form-card">

              <h2>Informations du rendez-vous</h2>

              <form onSubmit={this.handleSubmit}>

                <div className="reservation-field">

                  <label htmlFor="service">
                    Service
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={this.state.service}
                    onChange={this.handleChange}
                    required
                  >

                    {typesSoins.map((soin) => (
                      <option key={soin} value={soin}>
                        {soin}
                      </option>
                    ))}

                  </select>

                </div>

                <div className="reservation-field">

                  <label htmlFor="patient">
                    Patient
                  </label>

                  <input
                    id="patient"
                    type="text"
                    name="patient"
                    value={this.state.patient}
                    onChange={this.handleChange}
                    required
                  />

                </div>

                <div className="reservation-row">

                  <div className="reservation-field">

                    <label htmlFor="date">
                      Date
                    </label>

                    <input
                      id="date"
                      type="date"
                      name="date"
                      value={this.state.date}
                      onChange={this.handleChange}
                      min={new Date().toLocaleDateString("en-CA")}
                      required
                    />

                  </div>

                  <div className="reservation-field">

                    <label htmlFor="heure">
                      Heure
                    </label>

                    <input
                      id="heure"
                      type="time"
                      name="heure"
                      value={this.state.heure}
                      onChange={this.handleChange}
                      required
                    />

                  </div>

                </div>

                <div className="reservation-field">

                  <label htmlFor="adresse">
                    Adresse complète
                  </label>

                  <input
                    id="adresse"
                    type="text"
                    name="adresse"
                    value={this.state.adresse}
                    onChange={this.handleChange}
                    placeholder="Quartier, rue, numéro de maison..."
                    required
                  />

                </div>

                <div className="reservation-field">

                  <label htmlFor="telephone">
                    Téléphone
                  </label>

                  <input
                    id="telephone"
                    type="tel"
                    name="telephone"
                    value={this.state.telephone}
                    onChange={this.handleChange}
                    placeholder="Exemple : 06 00 00 00 00"
                    required
                  />

                </div>

                <div className="reservation-field">

                  <label htmlFor="motif">
                    Motif
                  </label>

                  <textarea
                    id="motif"
                    name="motif"
                    value={this.state.motif}
                    onChange={this.handleChange}
                    placeholder="Décrivez brièvement le besoin du patient..."
                    rows="4"
                  />

                </div>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Confirmer la demande
                </button>

              </form>

            </section>

            {/* RÉCAPITULATIF */}
            <aside className="reservation-summary">

              <h2>Récapitulatif</h2>

              <div className="summary-professional">

                <div className="professional-avatar">
                  {this.professionnel.nom.charAt(0).toUpperCase()}
                </div>

                <div>

                  <h3>
                    {this.professionnel.nom}
                  </h3>

                  <p>
                    {this.professionnel.specialite}
                  </p>

                  <p>
                    {this.professionnel.ville}
                  </p>

                </div>

              </div>

              <div className="summary-line">

                <span>Service</span>

                <strong>
                  {this.state.service}
                </strong>

              </div>

              <div className="summary-line">

                <span>Ville</span>

                <strong>
                  {this.professionnel.ville}
                </strong>

              </div>

              <div className="summary-line">

                <span>Quartier</span>

                <strong>
                  {this.state.quartier || "À préciser"}
                </strong>

              </div>

              <div className="summary-line">

                <span>Date</span>

                <strong>
                  {this.state.date}
                </strong>

              </div>

              <div className="summary-line">

                <span>Heure</span>

                <strong>
                  {this.state.heure}
                </strong>

              </div>

              <div className="summary-line">

                <span>Prix</span>

                <strong>
                  {total !== undefined
                    ? `${total} DH`
                    : "À confirmer"}
                </strong>

              </div>

              <div className="summary-total">

                <span>Total</span>

                <strong>
                  {total !== undefined
                    ? `${total} DH`
                    : "À confirmer"}
                </strong>

              </div>

              <p className="payment-info">
                Paiement en espèces à domicile.
              </p>

            </aside>

          </div>

          <div className="emergency">
            En cas d’urgence, appelez le 15.
          </div>

        </main>

      </div>
    );
  }
}

function Reservation(props) {
  const navigate = useNavigate();

  return (
    <ReservationClass
      {...props}
      navigate={navigate}
    />
  );
}

export default Reservation;
