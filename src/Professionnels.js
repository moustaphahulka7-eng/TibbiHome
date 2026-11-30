
import React, { Component } from "react";
import { Link } from "react-router-dom";

// Normaliser les noms des villes pour éviter les différences
// d'accents, de majuscules, d'espaces et d'écriture.
function normaliserVille(ville) {
  const nom = String(ville || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, " ")
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ");

  const variantesLaayoune = [
    "laayoune",
    "laayoun",
    "el aaiun",
    "el aaiun",
    "lion"
  ];

  if (variantesLaayoune.includes(nom)) {
    return "laayoune";
  }

  return nom;
}

class Professionnels extends Component {
  constructor(props) {
    super(props);

    let recherche = {};

    try {
      recherche = JSON.parse(
        localStorage.getItem("tibbiRecherche") || "{}"
      );
    } catch (error) {
      recherche = {};
    }

    this.typesSoins = [
      "Consultation à domicile",
      "Pansement",
      "Injection",
      "Prise de sang",
      "Perfusion",
      "Vaccination",
      "Surveillance de la tension",
      "Soins pour diabétiques",
      "Soins des plaies",
      "Retrait de points de suture",
      "Soins d'hygiène et de toilette",
      "Surveillance médicale à domicile"
    ];

    // Modèles de services et de tarifs par ville.
    this.profilsVilles = [
      {
        ville: "Laâyoune",
        specialite: "Infirmier polyvalent",
        quartiers: [
          "Maatallah",
          "25 Mars",
          "Centre-ville",
          "Al Wahda",
          "El Qods",
          "Al Amal",
          "Sakani",
          "Al Wifaq",
          "Al Aouda",
          "Hay Essalam"
        ],
        soins: this.typesSoins,
        disponibilites: ["Aujourd'hui", "Cette semaine"],
        horaires: ["10:00", "14:00", "16:00"],
        prix: {
          "Consultation à domicile": 150,
          "Pansement": 100,
          "Injection": 80,
          "Prise de sang": 120,
          "Perfusion": 170,
          "Vaccination": 100,
          "Surveillance de la tension": 80,
          "Soins pour diabétiques": 130,
          "Soins des plaies": 120,
          "Retrait de points de suture": 150,
          "Soins d'hygiène et de toilette": 120,
          "Surveillance médicale à domicile": 150
        }
      },
      {
        ville: "Casablanca",
        specialite: "Infirmier en soins généraux",
        quartiers: ["Maarif", "Aïn Sebaâ", "Sidi Maarouf"],
        soins: [
          "Consultation à domicile",
          "Pansement",
          "Injection",
          "Surveillance de la tension",
          "Soins des plaies"
        ],
        disponibilites: ["Aujourd'hui", "Cette semaine"],
        horaires: ["09:00", "13:00", "17:00"],
        prix: {
          "Consultation à domicile": 160,
          "Pansement": 110,
          "Injection": 90,
          "Surveillance de la tension": 90,
          "Soins des plaies": 130
        }
      },
      {
        ville: "Rabat",
        specialite: "Infirmier en soins post-opératoires",
        quartiers: ["Agdal", "Hay Riad", "Hassan"],
        soins: [
          "Consultation à domicile",
          "Pansement",
          "Soins des plaies",
          "Retrait de points de suture",
          "Surveillance médicale à domicile"
        ],
        disponibilites: ["Aujourd'hui", "Cette semaine"],
        horaires: ["08:00", "12:00", "15:00"],
        prix: {
          "Consultation à domicile": 170,
          "Pansement": 120,
          "Soins des plaies": 140,
          "Retrait de points de suture": 160,
          "Surveillance médicale à domicile": 170
        }
      },
      {
        ville: "Marrakech",
        specialite: "Infirmier en pansements et injections",
        quartiers: ["Guéliz", "Médina", "Massira"],
        soins: [
          "Consultation à domicile",
          "Pansement",
          "Injection",
          "Soins des plaies"
        ],
        disponibilites: ["Aujourd'hui", "Cette semaine"],
        horaires: ["10:00", "14:00", "18:00"],
        prix: {
          "Consultation à domicile": 150,
          "Pansement": 100,
          "Injection": 85,
          "Soins des plaies": 120
        }
      },
      {
        ville: "Agadir",
        specialite: "Infirmier en prélèvements",
        quartiers: ["Talborjt", "Dakhla", "Founty"],
        soins: [
          "Consultation à domicile",
          "Prise de sang",
          "Injection",
          "Surveillance de la tension"
        ],
        disponibilites: ["Aujourd'hui", "Cette semaine"],
        horaires: ["09:00", "11:00", "16:00"],
        prix: {
          "Consultation à domicile": 150,
          "Prise de sang": 120,
          "Injection": 85,
          "Surveillance de la tension": 90
        }
      },
      {
        ville: "Tanger",
        specialite: "Infirmier en soins aux personnes âgées",
        quartiers: ["Malabata", "Centre-ville", "Iberia"],
        soins: [
          "Consultation à domicile",
          "Soins d'hygiène et de toilette",
          "Surveillance de la tension",
          "Surveillance médicale à domicile",
          "Soins pour diabétiques"
        ],
        disponibilites: ["Aujourd'hui", "Cette semaine"],
        horaires: ["08:00", "13:00", "17:00"],
        prix: {
          "Consultation à domicile": 180,
          "Soins d'hygiène et de toilette": 140,
          "Surveillance de la tension": 100,
          "Surveillance médicale à domicile": 180,
          "Soins pour diabétiques": 150
        }
      },
      {
        ville: "Fès",
        specialite: "Infirmier en perfusion",
        quartiers: ["Agdal", "Ville Nouvelle", "Narjiss"],
        soins: [
          "Consultation à domicile",
          "Perfusion",
          "Injection",
          "Surveillance médicale à domicile"
        ],
        disponibilites: ["Aujourd'hui", "Cette semaine"],
        horaires: ["09:00", "14:00", "18:00"],
        prix: {
          "Consultation à domicile": 150,
          "Perfusion": 180,
          "Injection": 90,
          "Surveillance médicale à domicile": 160
        }
      },
      {
        ville: "Oujda",
        specialite: "Infirmier en soins généraux",
        quartiers: ["Centre-ville", "Al Qods", "Hay Al Hikma"],
        soins: [
          "Consultation à domicile",
          "Pansement",
          "Injection",
          "Prise de sang",
          "Surveillance de la tension"
        ],
        disponibilites: ["Aujourd'hui", "Cette semaine"],
        horaires: ["10:00", "13:00", "16:00"],
        prix: {
          "Consultation à domicile": 140,
          "Pansement": 100,
          "Injection": 80,
          "Prise de sang": 110,
          "Surveillance de la tension": 80
        }
      },
      {
        ville: "Meknès",
        specialite: "Infirmier en soins post-opératoires",
        quartiers: ["Hamria", "Marjane", "Centre-ville"],
        soins: [
          "Consultation à domicile",
          "Pansement",
          "Soins des plaies",
          "Retrait de points de suture"
        ],
        disponibilites: ["Aujourd'hui", "Cette semaine"],
        horaires: ["08:00", "12:00", "16:00"],
        prix: {
          "Consultation à domicile": 150,
          "Pansement": 110,
          "Soins des plaies": 130,
          "Retrait de points de suture": 150
        }
      },
      {
        ville: "Dakhla",
        specialite: "Infirmier en pansements et injections",
        quartiers: ["Centre-ville", "Al Wakala", "Hay Al Kassam"],
        soins: [
          "Consultation à domicile",
          "Pansement",
          "Injection",
          "Soins des plaies"
        ],
        disponibilites: ["Aujourd'hui", "Cette semaine"],
        horaires: ["09:00", "14:00", "17:00"],
        prix: {
          "Consultation à domicile": 150,
          "Pansement": 100,
          "Injection": 85,
          "Soins des plaies": 120
        }
      }
    ];

    // Récupérer les comptes inscrits.
    let utilisateurs = [];

    try {
      utilisateurs = JSON.parse(
        localStorage.getItem("tibbiUtilisateurs") || "[]"
      );

      if (!Array.isArray(utilisateurs)) {
        utilisateurs = [];
      }
    } catch (error) {
      utilisateurs = [];
    }

    // Récupérer uniquement les comptes infirmiers
    // et les associer au modèle de leur ville.
    this.professionnels = utilisateurs
      .filter(
        (compte) =>
          String(compte.role || "").trim().toLowerCase() ===
          "infirmier"
      )
      .map((compte) => {
        const modele = this.profilsVilles.find(
          (profil) =>
            normaliserVille(profil.ville) ===
            normaliserVille(compte.ville)
        );

        if (!modele) {
          return null;
        }

        return {
          ...modele,

          id: compte.id,
          infirmierId: compte.id,
          infirmierEmail: compte.email,
          nom: compte.nom,

          initiale: compte.nom
            ? compte.nom.charAt(0).toUpperCase()
            : "I",

          // Informations du compte infirmier.
          specialite: compte.soins || modele.specialite,
          autorisation: compte.autorisation || "",
          nomDiplome: compte.nomDiplome || ""
        };
      })
      .filter(Boolean);

    this.state = {
      specialite: "",
      ville: recherche.ville || "Laâyoune",
      quartier: recherche.quartier || "",
      typeSoin: recherche.typeSoin || "Tous les soins",
      disponibilite: "",
      prixMaximum: "",
      message: ""
    };
  }

  get villes() {
    return [
      "Laâyoune",
      "Casablanca",
      "Rabat",
      "Marrakech",
      "Agadir",
      "Tanger",
      "Fès",
      "Oujda",
      "Meknès",
      "Dakhla"
    ];
  }

  handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "ville") {
      this.setState({
        ville: value,
        quartier: "",
        specialite: "",
        message: ""
      });
    } else {
      this.setState({
        [name]: value,
        message: ""
      });
    }
  };

  handleReset = () => {
    this.setState({
      specialite: "",
      ville: "Laâyoune",
      quartier: "",
      typeSoin: "Tous les soins",
      disponibilite: "",
      prixMaximum: "",
      message: ""
    });
  };

  handleSearch = (event) => {
    event.preventDefault();

    const recherche = {
      ville: this.state.ville,
      quartier: this.state.quartier,
      typeSoin: this.state.typeSoin
    };

    localStorage.setItem(
      "tibbiRecherche",
      JSON.stringify(recherche)
    );

    this.setState({
      message: "Vos critères de recherche ont été appliqués."
    });
  };

  handleSelectProfessional = (professionnel) => {
    const prix =
      this.state.typeSoin === "Tous les soins"
        ? null
        : professionnel.prix[this.state.typeSoin] ?? null;

    const selection = {
      ...professionnel,
      infirmierId: professionnel.infirmierId,
      infirmierEmail: professionnel.infirmierEmail,
      typeSoin: this.state.typeSoin,
      quartier: this.state.quartier,
      prix
    };

    localStorage.setItem(
      "tibbiProfessionnel",
      JSON.stringify(selection)
    );
  };

  render() {
    const professionnelsFiltres = this.professionnels.filter(
      (professionnel) => {
        const correspondVille =
          normaliserVille(professionnel.ville) ===
          normaliserVille(this.state.ville);

        const correspondSoin =
          this.state.typeSoin === "Tous les soins" ||
          professionnel.soins.includes(this.state.typeSoin);

        const correspondQuartier =
          this.state.quartier === "" ||
          professionnel.quartiers.includes(this.state.quartier);

        const correspondDisponibilite =
          this.state.disponibilite === "" ||
          professionnel.disponibilites.includes(
            this.state.disponibilite
          );

        const correspondSpecialite =
          this.state.specialite === "" ||
          professionnel.specialite === this.state.specialite;

        const prix =
          this.state.typeSoin === "Tous les soins"
            ? Math.min(...Object.values(professionnel.prix))
            : professionnel.prix[this.state.typeSoin];

        const correspondPrix =
          this.state.prixMaximum === "" ||
          (
            prix !== undefined &&
            prix <= Number(this.state.prixMaximum)
          );

        return (
          correspondVille &&
          correspondSoin &&
          correspondQuartier &&
          correspondDisponibilite &&
          correspondSpecialite &&
          correspondPrix
        );
      }
    );

    // Récupérer les infirmiers de la ville sélectionnée.
    const professionnelsVille = this.professionnels.filter(
      (professionnel) =>
        normaliserVille(professionnel.ville) ===
        normaliserVille(this.state.ville)
    );

    const specialitesVille = [
      ...new Set(
        professionnelsVille.map((p) => p.specialite)
      )
    ];

    const quartiersVille = [
      ...new Set(
        professionnelsVille.flatMap((p) => p.quartiers)
      )
    ];

    return (
      <div className="app">

        <header className="navbar">
          <div className="logo">TibbiHome</div>

          <nav className="nav-links">
            <Link to="/accueil">Accueil</Link>

            <Link to="/professionnels" className="active">
              Professionnels
            </Link>

            <Link to="/rendez-vous">
              Mes rendez-vous
            </Link>
          </nav>

          <div className="user">
            <span>
              {(() => {
                try {
                  const session = JSON.parse(
                    localStorage.getItem(
                      "tibbiUtilisateurConnecte"
                    ) || "null"
                  );

                  return session?.nom || "Patient";
                } catch (error) {
                  return "Patient";
                }
              })()}
            </span>

            <div className="user-avatar">
              {(() => {
                try {
                  const session = JSON.parse(
                    localStorage.getItem(
                      "tibbiUtilisateurConnecte"
                    ) || "null"
                  );

                  return (
                    session?.nom?.charAt(0)?.toUpperCase() || "P"
                  );
                } catch (error) {
                  return "P";
                }
              })()}
            </div>
          </div>
        </header>

        <main className="professionals-container">

          <section className="professionals-heading">
            <h1>Nos infirmiers à domicile au Maroc</h1>

            <p>
              Trouvez un infirmier selon votre ville et vos besoins
              en soins à domicile.
            </p>
          </section>

          <section className="selected-search">
            <h2>Votre recherche</h2>

            <p>
              <strong>Ville :</strong> {this.state.ville}
            </p>

            <p>
              <strong>Type de soin :</strong>{" "}
              {this.state.typeSoin}
            </p>

            <p>
              <strong>Quartier :</strong>{" "}
              {this.state.quartier || "Tous les quartiers"}
            </p>
          </section>

          <div className="professionals-layout">

            <aside className="filters-card">
              <h2>Filtres</h2>

              <form onSubmit={this.handleSearch}>

                <div className="filter-group">
                  <label htmlFor="ville">Ville</label>

                  <select
                    id="ville"
                    name="ville"
                    value={this.state.ville}
                    onChange={this.handleChange}
                  >
                    {this.villes.map((ville) => (
                      <option key={ville} value={ville}>
                        {ville}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="typeSoin">Type de soin</label>

                  <select
                    id="typeSoin"
                    name="typeSoin"
                    value={this.state.typeSoin}
                    onChange={this.handleChange}
                  >
                    <option value="Tous les soins">
                      Tous les soins
                    </option>

                    {this.typesSoins.map((soin) => (
                      <option key={soin} value={soin}>
                        {soin}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="quartier">Quartier</label>

                  <select
                    id="quartier"
                    name="quartier"
                    value={this.state.quartier}
                    onChange={this.handleChange}
                  >
                    <option value="">Tous les quartiers</option>

                    {quartiersVille.map((quartier) => (
                      <option key={quartier} value={quartier}>
                        {quartier}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="specialite">Spécialité</label>

                  <select
                    id="specialite"
                    name="specialite"
                    value={this.state.specialite}
                    onChange={this.handleChange}
                  >
                    <option value="">
                      Toutes les spécialités
                    </option>

                    {specialitesVille.map((specialite) => (
                      <option key={specialite} value={specialite}>
                        {specialite}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="disponibilite">
                    Disponibilité
                  </label>

                  <select
                    id="disponibilite"
                    name="disponibilite"
                    value={this.state.disponibilite}
                    onChange={this.handleChange}
                  >
                    <option value="">
                      Toutes les disponibilités
                    </option>

                    <option value="Aujourd'hui">
                      Aujourd'hui
                    </option>

                    <option value="Cette semaine">
                      Cette semaine
                    </option>
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="prixMaximum">
                    Prix maximum
                  </label>

                  <select
                    id="prixMaximum"
                    name="prixMaximum"
                    value={this.state.prixMaximum}
                    onChange={this.handleChange}
                  >
                    <option value="">Tous les prix</option>
                    <option value="100">100 DH</option>
                    <option value="150">150 DH</option>
                    <option value="200">200 DH</option>
                    <option value="300">300 DH</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Appliquer les filtres
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={this.handleReset}
                >
                  Réinitialiser les filtres
                </button>

              </form>
            </aside>

            <section className="professionals-results">

              {this.state.message && (
                <p className="search-message">
                  {this.state.message}
                </p>
              )}

              <h2>
                {professionnelsFiltres.length} infirmier(s) trouvé(s)
              </h2>

              {professionnelsFiltres.length > 0 ? (

                professionnelsFiltres.map((professionnel) => {
                  const prix =
                    this.state.typeSoin === "Tous les soins"
                      ? null
                      : professionnel.prix[this.state.typeSoin];

                  return (
                    <div
                      className="professional-result-card"
                      key={professionnel.id}
                    >

                      <div className="professional-avatar">
                        {professionnel.initiale}
                      </div>

                      <div className="professional-details">
                        <h2>{professionnel.nom}</h2>

                        <p>{professionnel.specialite}</p>

                        <p>{professionnel.ville}</p>

                        <p>
                          <strong>Soins proposés :</strong>{" "}
                          {professionnel.soins.join(", ")}
                        </p>

                        <p>
                          <strong>Quartiers :</strong>{" "}
                          {professionnel.quartiers.join(", ")}
                        </p>

                        <p>
                          <strong>Disponibilité :</strong>{" "}
                          {professionnel.disponibilites.join(", ")}
                        </p>

                        <p>
                          <strong>Horaires :</strong>{" "}
                          {professionnel.horaires.join(", ")}
                        </p>

                        <p>
                          <strong>Tarif :</strong>{" "}
                          {prix !== null
                            ? `${prix} DH`
                            : `À partir de ${Math.min(
                                ...Object.values(professionnel.prix)
                              )} DH`}
                        </p>
                      </div>

                      <div className="professional-actions">

                        <Link
                          to="/profil"
                          className="secondary-button"
                          onClick={() =>
                            this.handleSelectProfessional(professionnel)
                          }
                        >
                          Voir le profil
                        </Link>

                        <Link
                          to="/profil"
                          className="primary-button"
                          onClick={() =>
                            this.handleSelectProfessional(professionnel)
                          }
                        >
                          Réserver
                        </Link>

                      </div>

                    </div>
                  );
                })

              ) : (

                <div className="no-results">
                  <h3>Aucun infirmier trouvé</h3>

                  <p>
                    Aucun compte infirmier n'est actuellement inscrit
                    dans cette ville ou ne correspond à vos critères.
                    Essayez une autre ville ou revenez plus tard.
                  </p>
                </div>

              )}

            </section>

          </div>

          <div className="emergency">
            En cas d’urgence, appelez le 15.
          </div>

        </main>
      </div>
    );
  }
}

export default Professionnels;
