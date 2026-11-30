
import React, { Component } from "react";
import { Link } from "react-router-dom";

class RendezVous extends Component {
  constructor(props) {
    super(props);

    this.state = {
      reservations: [],
      editingId: null,
      message: "",
      date: "",
      heure: "",
      adresse: "",
      telephone: "",
      patient: "",
      motif: ""
    };
  }

  componentDidMount() {
    this.chargerReservations();

    // Actualiser si l'infirmier modifie une réservation dans un autre onglet
    window.addEventListener("storage", this.actualiserDepuisStockage);

    // Actualiser lorsque le patient revient sur cette page
    window.addEventListener("focus", this.actualiserDepuisStockage);
  }

  componentWillUnmount() {
    window.removeEventListener("storage", this.actualiserDepuisStockage);
    window.removeEventListener("focus", this.actualiserDepuisStockage);
  }

  // Charger les réservations depuis le stockage
  chargerReservations = () => {
    let reservations = [];

    try {
      const nouvelles = JSON.parse(
        localStorage.getItem("tibbiRendezVous") || "[]"
      );

      if (Array.isArray(nouvelles)) {
        reservations = nouvelles;
      }

      const anciennes = JSON.parse(
        localStorage.getItem("tibbiReservations") || "[]"
      );

      if (Array.isArray(anciennes)) {
        anciennes.forEach((ancienne) => {
          const existe = reservations.some(
            (r) => String(r.id) === String(ancienne.id)
          );

          if (!existe) {
            reservations.push(ancienne);
          }
        });
      }

      const ancienneReservation = JSON.parse(
        localStorage.getItem("tibbiReservation") || "null"
      );

      if (ancienneReservation) {
        const existe = reservations.some(
          (r) => String(r.id) === String(ancienneReservation.id)
        );

        if (!existe) {
          reservations.unshift(ancienneReservation);
        }

        localStorage.removeItem("tibbiReservation");
      }

      reservations = reservations.map((reservation, index) => ({
        ...reservation,
        id: reservation.id || Date.now() + index
      }));

      localStorage.setItem(
        "tibbiRendezVous",
        JSON.stringify(reservations)
      );

      localStorage.setItem(
        "tibbiReservations",
        JSON.stringify(reservations)
      );

      this.setState({ reservations });
    } catch (error) {
      console.error("Erreur de chargement des rendez-vous :", error);
      this.setState({ reservations: [] });
    }
  };

  // Actualiser sans réécrire le stockage : évite les boucles entre onglets
  actualiserDepuisStockage = () => {
    try {
      const nouvelles = JSON.parse(
        localStorage.getItem("tibbiRendezVous") || "[]"
      );

      if (Array.isArray(nouvelles)) {
        this.setState({ reservations: nouvelles });
      }
    } catch (error) {
      console.error("Erreur d'actualisation :", error);
    }
  };

  // Sauvegarder les réservations
  sauvegarderReservations = (reservations) => {
    localStorage.setItem(
      "tibbiRendezVous",
      JSON.stringify(reservations)
    );

    localStorage.setItem(
      "tibbiReservations",
      JSON.stringify(reservations)
    );

    this.setState({ reservations });
  };

  handleChange = (event) => {
    const { name, value } = event.target;

    this.setState({
      [name]: value,
      message: ""
    });
  };

  // Modifier un rendez-vous
  handleModification = (reservation) => {
    this.setState({
      editingId: reservation.id,
      date: reservation.date || "",
      heure: reservation.heure || "",
      adresse: reservation.adresse || "",
      telephone: reservation.telephone || "",
      patient: reservation.patient || "",
      motif: reservation.motif || "",
      message: ""
    });
  };

  // Enregistrer les modifications
  handleSave = (event) => {
    event.preventDefault();

    const reservations = this.state.reservations.map((reservation) => {
      if (String(reservation.id) === String(this.state.editingId)) {
        return {
          ...reservation,
          date: this.state.date,
          heure: this.state.heure,
          adresse: this.state.adresse,
          telephone: this.state.telephone,
          patient: this.state.patient,
          motif: this.state.motif
        };
      }

      return reservation;
    });

    this.sauvegarderReservations(reservations);

    this.setState({
      editingId: null,
      message: "Votre rendez-vous a été modifié avec succès."
    });
  };

  // Annuler un rendez-vous
  handleAnnulation = (id) => {
    const confirmation = window.confirm(
      "Voulez-vous vraiment annuler ce rendez-vous ?"
    );

    if (!confirmation) return;

    const reservations = this.state.reservations.map((reservation) => {
      if (String(reservation.id) === String(id)) {
        return {
          ...reservation,
          statut: "Annulé"
        };
      }

      return reservation;
    });

    this.sauvegarderReservations(reservations);

    this.setState({
      editingId: null,
      message: "Le rendez-vous a été annulé."
    });
  };

  // Retour sans enregistrer
  handleRetour = () => {
    this.setState({
      editingId: null,
      message: ""
    });
  };

  // Formater la date
  dateFormatee = (date) => {
    if (!date) return "Non renseignée";

    return new Date(date + "T00:00:00").toLocaleDateString("fr-FR");
  };

  render() {
    const { reservations, editingId, message } = this.state;

    const reservationsActives = reservations.filter(
      (reservation) => reservation.statut !== "Annulé"
    );

    const reservationsAnnulees = reservations.filter(
      (reservation) => reservation.statut === "Annulé"
    );

    return (
      <div className="app">
        <header className="navbar">
          <div className="logo">TibbiHome</div>

          <nav className="nav-links">
            <Link to="/accueil">Accueil</Link>
            <Link to="/professionnels">Professionnels</Link>
            <Link to="/rendez-vous" className="active">
              Mes rendez-vous
            </Link>
          </nav>

          <div className="user">
            <span>Moustapha</span>
            <div className="user-avatar">M</div>
          </div>
        </header>

        <main className="appointments-container">
          <section className="appointments-heading">
            <h1>Mes rendez-vous</h1>
            <p>
              Consultez et gérez vos demandes de soins à domicile.
            </p>
          </section>

          {message && (
            <p className="appointment-message">{message}</p>
          )}

          {reservations.length === 0 ? (
            <section className="empty-appointments">
              <h2>Aucun rendez-vous</h2>
              <p>
                Vous n'avez pas encore effectué de réservation.
              </p>

              <Link to="/professionnels" className="primary-button">
                Trouver un infirmier
              </Link>
            </section>
          ) : (
            <>
              {reservationsActives.length > 0 && (
                <section>
                  <h2>Rendez-vous à venir</h2>

                  {reservationsActives.map((reservation) => (
                    <section
                      className="appointment-card"
                      key={reservation.id}
                    >
                      <div className="appointment-header">
                        <div>
                          <h2>
                            {reservation.service || reservation.typeSoin}
                          </h2>
                          <p>
                            Rendez-vous avec {reservation.professionnel}
                          </p>
                        </div>

                        <span className="appointment-status">
                          {reservation.statut || "Demande envoyée"}
                        </span>
                      </div>

                      <div className="appointment-professional">
                        <div className="professional-avatar">
                          {reservation.professionnel?.charAt(0) || "M"}
                        </div>

                        <div>
                          <h3>
                            {reservation.professionnel || "Mohamed"}
                          </h3>
                          <p>
                            {reservation.specialite || "Infirmier"}
                          </p>
                          <p>
                            Ville : {reservation.ville || "Laâyoune"}
                          </p>
                        </div>
                      </div>

                      {editingId === reservation.id ? (
                        <form
                          className="appointment-edit-form"
                          onSubmit={this.handleSave}
                        >
                          <div className="appointment-info">
                            <div>
                              <label htmlFor="date">Nouvelle date</label>
                              <input
                                id="date"
                                type="date"
                                name="date"
                                value={this.state.date}
                                onChange={this.handleChange}
                                required
                              />
                            </div>

                            <div>
                              <label htmlFor="heure">Nouvelle heure</label>
                              <input
                                id="heure"
                                type="time"
                                name="heure"
                                value={this.state.heure}
                                onChange={this.handleChange}
                                required
                              />
                            </div>

                            <div>
                              <label htmlFor="patient">Patient</label>
                              <input
                                id="patient"
                                type="text"
                                name="patient"
                                value={this.state.patient}
                                onChange={this.handleChange}
                                required
                              />
                            </div>

                            <div>
                              <label htmlFor="adresse">Adresse</label>
                              <input
                                id="adresse"
                                type="text"
                                name="adresse"
                                value={this.state.adresse}
                                onChange={this.handleChange}
                                required
                              />
                            </div>

                            <div>
                              <label htmlFor="telephone">Téléphone</label>
                              <input
                                id="telephone"
                                type="tel"
                                name="telephone"
                                value={this.state.telephone}
                                onChange={this.handleChange}
                                required
                              />
                            </div>

                            <div>
                              <label htmlFor="motif">Motif</label>
                              <input
                                id="motif"
                                type="text"
                                name="motif"
                                value={this.state.motif}
                                onChange={this.handleChange}
                              />
                            </div>
                          </div>

                          <div className="appointment-actions">
                            <button
                              type="submit"
                              className="primary-button"
                            >
                              Enregistrer
                            </button>

                            <button
                              type="button"
                              className="secondary-button"
                              onClick={this.handleRetour}
                            >
                              Retour
                            </button>
                          </div>
                        </form>
                      ) : (
                        <>
                          <div className="appointment-info">
                            <div>
                              <span>Date et heure</span>
                              <strong>
                                {this.dateFormatee(reservation.date)} à{" "}
                                {reservation.heure || "Non renseignée"}
                              </strong>
                            </div>

                            <div>
                              <span>Adresse</span>
                              <strong>
                                {reservation.adresse || "Non renseignée"}
                              </strong>
                            </div>

                            <div>
                              <span>Patient</span>
                              <strong>
                                {reservation.patient || "Non renseigné"}
                              </strong>
                            </div>

                            <div>
                              <span>Téléphone</span>
                              <strong>
                                {reservation.telephone || "Non renseigné"}
                              </strong>
                            </div>

                            <div>
                              <span>Montant</span>
                              <strong>
                                {reservation.prix !== null &&
                                reservation.prix !== undefined
                                  ? `${reservation.prix} DH`
                                  : "À confirmer"}
                              </strong>
                            </div>

                            <div>
                              <span>Motif</span>
                              <strong>
                                {reservation.motif || "Non renseigné"}
                              </strong>
                            </div>
                          </div>

                          <p className="appointment-payment">
                            Paiement :{" "}
                            {reservation.paiement || "Espèces à domicile"}.
                          </p>

                          <div className="appointment-actions">
                            <button
                              className="secondary-button"
                              onClick={() =>
                                this.handleModification(reservation)
                              }
                            >
                              Modifier
                            </button>

                            <button
                              className="cancel-button"
                              onClick={() =>
                                this.handleAnnulation(reservation.id)
                              }
                            >
                              Annuler
                            </button>
                          </div>
                        </>
                      )}
                    </section>
                  ))}
                </section>
              )}

              {reservationsAnnulees.length > 0 && (
                <section className="appointment-history">
                  <h2>Historique des rendez-vous annulés</h2>

                  {reservationsAnnulees.map((reservation) => (
                    <div
                      className="appointment-card"
                      key={reservation.id}
                    >
                      <h3>
                        {reservation.service || reservation.typeSoin}
                      </h3>

                      <p>
                        Avec {reservation.professionnel || "Mohamed"}
                      </p>

                      <p>
                        Ville : {reservation.ville || "Laâyoune"}
                      </p>

                      <p>
                        Date : {this.dateFormatee(reservation.date)}
                      </p>

                      <p>
                        Statut : <strong>Annulé</strong>
                      </p>
                    </div>
                  ))}
                </section>
              )}
            </>
          )}

          <div className="emergency">
            En cas d’urgence, appelez le 15.
          </div>
        </main>
      </div>
    );
  }
}

export default RendezVous;
