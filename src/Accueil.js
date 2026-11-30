import React, { Component } from "react";
import { Link, useNavigate } from "react-router-dom";

class AccueilClass extends Component {
  constructor(props) {
    super(props);

    this.state = {
      ville: "Rabat",
      typeSoin: "Tous les soins"
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;

    this.setState({
      [name]: value
    });
  };

  handleServiceClick = (service) => {
    this.setState({
      typeSoin: service
    });
  };

  handleSearch = (event) => {
    event.preventDefault();

    const recherche = {
      ville: this.state.ville,
      typeSoin: this.state.typeSoin
    };

    localStorage.setItem(
      "tibbiRecherche",
      JSON.stringify(recherche)
    );

    this.props.navigate("/professionnels");
  };

  render() {
    const villes = [
      "Rabat",
      "Casablanca",
      "Marrakech",
      "Fès",
      "Tanger",
      "Agadir",
      "Laâyoune",
      "Oujda",
      "Meknès",
      "Tétouan"
    ];

    const typesSoins = [
      "Tous les soins",
      "Pansements",
      "Injections",
      "Prélèvements",
      "Perfusions"
    ];

    const services = [
      { nom: "Pansements", emoji: "🩹" },
      { nom: "Injections", emoji: "💉" },
      { nom: "Prélèvements", emoji: "🧪" },
      { nom: "Perfusions", emoji: "💧" }
    ];

    return (
      <div className="home-pdf">

        <style>{`

          .home-pdf {
            min-height: 100vh;
            background: #F3F8F9;
            color: #263640;
            font-family: Arial, sans-serif;
          }

          .home-pdf * {
            box-sizing: border-box;
          }

          .home-header {
            height: 62px;
            background: white;
            border-bottom: 1px solid #DDE5E8;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 9%;
          }

          .home-logo {
            color: #087F8C;
            font-size: 21px;
            font-weight: bold;
          }

          .home-nav {
            display: flex;
            align-items: center;
            gap: 25px;
          }

          .home-nav a {
            text-decoration: none;
            color: #263640;
            font-size: 14px;
          }

          .home-nav a.active {
            font-weight: bold;
            color: #087F8C;
          }

          .home-actions {
            display: flex;
            align-items: center;
            gap: 12px;
          }

          .home-language {
            color: #087F8C;
            font-size: 12px;
            background: #EAF5F4;
            padding: 6px 10px;
            border-radius: 20px;
          }

          .home-login {
            text-decoration: none;
            background: #087F8C;
            color: white;
            padding: 10px 18px;
            border-radius: 8px;
            font-size: 13px;
          }

          .home-login:hover {
            background: #164E57;
          }

          .home-hero {
            background: #E1F3F4;
            text-align: center;
            padding: 38px 20px;
          }

          .home-hero h1 {
            font-size: 29px;
            margin: 0 0 10px;
            color: #263640;
          }

          .home-hero p {
            color: #647579;
            font-size: 14px;
            margin-bottom: 25px;
          }

          .home-search {
            max-width: 550px;
            margin: auto;
            display: grid;
            grid-template-columns: 1fr 1fr auto;
            gap: 10px;
            align-items: end;
            text-align: left;
          }

          .home-field {
            display: flex;
            flex-direction: column;
            gap: 7px;
          }

          .home-field label {
            font-size: 12px;
            font-weight: bold;
          }

          .home-field select {
            width: 100%;
            height: 39px;
            padding: 0 10px;
            border: 1px solid #D8E2E5;
            border-radius: 6px;
            background: white;
            color: #263640;
          }

          .home-search-button {
            height: 39px;
            padding: 0 20px;
            background: #087F8C;
            color: white;
            border: none;
            border-radius: 7px;
            font-weight: bold;
            cursor: pointer;
          }

          .home-search-button:hover {
            background: #164E57;
          }

          .home-sections {
            max-width: 850px;
            margin: auto;
            padding: 28px 0 45px;
          }

          .home-section {
            margin-bottom: 28px;
          }

          .home-section h2 {
            font-size: 19px;
            margin: 0 0 14px;
          }

          .home-services {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 12px;
          }

          .home-service-card {
            background: white;
            border: 1px solid #DDE5E8;
            border-radius: 10px;
            min-height: 75px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 8px;
            cursor: pointer;
            transition: 0.2s;
          }

          .home-service-card:hover,
          .home-service-card.selected {
            border-color: #087F8C;
            background: #EAF5F4;
          }

          .home-service-card span:first-child {
            font-size: 23px;
          }

          .home-service-card strong {
            font-size: 12px;
          }

          .home-steps {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 12px;
          }

          .home-step {
            background: white;
            border: 1px solid #DDE5E8;
            border-radius: 10px;
            min-height: 86px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 6px;
            text-align: center;
            padding: 12px;
          }

          .home-step-number {
            background: #087F8C;
            color: white;
            width: 28px;
            height: 28px;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 50%;
            font-size: 12px;
            font-weight: bold;
          }

          .home-step strong {
            font-size: 12px;
          }

          .home-step small {
            color: #647579;
            font-size: 11px;
          }

          .home-trust {
            background: white;
            border: 1px solid #DDE5E8;
            border-radius: 10px;
            text-align: center;
            padding: 17px;
          }

          .home-trust h2 {
            font-size: 17px;
            margin: 0 0 8px;
          }

          .home-trust p {
            font-size: 11px;
            color: #647579;
            margin: 8px 0;
          }

          .home-verified {
            display: inline-block;
            background: #E1F3F0;
            color: #087F8C;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 10px;
            margin: 5px;
          }

          .home-quote {
            font-style: italic;
          }

          .home-footer {
            background: white;
            border-top: 1px solid #DDE5E8;
            text-align: center;
            padding: 20px;
            color: #647579;
            font-size: 12px;
          }

          @media(max-width: 900px) {
            .home-header {
              padding: 0 4%;
            }

            .home-sections {
              margin: 0 5%;
            }
          }

          @media(max-width: 650px) {
            .home-header {
              height: auto;
              flex-wrap: wrap;
              gap: 15px;
              padding: 15px;
            }

            .home-nav {
              order: 3;
              width: 100%;
              justify-content: center;
              gap: 15px;
            }

            .home-nav a {
              font-size: 12px;
            }

            .home-hero h1 {
              font-size: 23px;
            }

            .home-search {
              grid-template-columns: 1fr;
            }

            .home-search-button {
              width: 100%;
            }

            .home-services {
              grid-template-columns: repeat(2, 1fr);
            }

            .home-steps {
              grid-template-columns: 1fr;
            }
          }

        `}</style>

        {/* NAVIGATION */}
        <header className="home-header">

          <div className="home-logo">
            TibbiHome
          </div>

          <nav className="home-nav">

            <Link to="/accueil" className="active">
              Accueil
            </Link>

            <Link to="/professionnels">
              Rechercher
            </Link>

            <Link to="/rendez-vous">
              Mes RDV
            </Link>

          </nav>

          <div className="home-actions">

            <span className="home-language">
              FR | AR
            </span>

            <Link to="/mon-compte" className="home-login">
              Mon compte
            </Link>

            <Link to="/" className="home-login">
              Déconnexion
            </Link>

          </div>

        </header>

        {/* PRESENTATION ET RECHERCHE */}
        <section className="home-hero">

          <h1>
            Trouvez un infirmier près de chez vous
          </h1>

          <p>
            Soins à domicile partout au Maroc
          </p>

          <form
            className="home-search"
            onSubmit={this.handleSearch}
          >

            <div className="home-field">

              <label htmlFor="ville">
                Ville
              </label>

              <select
                id="ville"
                name="ville"
                value={this.state.ville}
                onChange={this.handleChange}
                required
              >
                {villes.map((ville, index) => (
                  <option key={index} value={ville}>
                    {ville}
                  </option>
                ))}
              </select>

            </div>

            <div className="home-field">

              <label htmlFor="typeSoin">
                Type de soin
              </label>

              <select
                id="typeSoin"
                name="typeSoin"
                value={this.state.typeSoin}
                onChange={this.handleChange}
                required
              >
                {typesSoins.map((soin, index) => (
                  <option key={index} value={soin}>
                    {soin}
                  </option>
                ))}
              </select>

            </div>

            <button
              type="submit"
              className="home-search-button"
            >
              Rechercher
            </button>

          </form>

        </section>

        <main className="home-sections">

          {/* SOINS COURANTS */}
          <section className="home-section">

            <h2>Soins courants</h2>

            <div className="home-services">

              {services.map((service, index) => (
                <div
                  key={index}
                  className={
                    this.state.typeSoin === service.nom
                      ? "home-service-card selected"
                      : "home-service-card"
                  }
                  onClick={() =>
                    this.handleServiceClick(service.nom)
                  }
                >

                  <span>{service.emoji}</span>

                  <strong>{service.nom}</strong>

                </div>
              ))}

            </div>

          </section>

          {/* COMMENT CA MARCHE */}
          <section className="home-section">

            <h2>Comment ça marche</h2>

            <div className="home-steps">

              <div className="home-step">

                <div className="home-step-number">
                  1
                </div>

                <strong>Je cherche</strong>

                <small>
                  Ville et type de soin
                </small>

              </div>

              <div className="home-step">

                <div className="home-step-number">
                  2
                </div>

                <strong>Je compare</strong>

                <small>
                  Avis, tarifs, profils vérifiés
                </small>

              </div>

              <div className="home-step">

                <div className="home-step-number">
                  3
                </div>

                <strong>Je réserve</strong>

                <small>
                  Date, heure, adresse
                </small>

              </div>

            </div>

          </section>

          {/* CONFIANCE */}
          <section className="home-trust">

            <h2>Des soins en confiance</h2>

            <p>
              Diplômes et autorisations vérifiés ·
              Avis réels de patients ·
              Prix clairs en MAD
            </p>

            <span className="home-verified">
              Vérifié
            </span>

            <p className="home-quote">
              « Mon père a été soigné chez lui, sans stress. »
              — Selma, Rabat
            </p>

          </section>

        </main>

        {/* FOOTER */}
        <footer className="home-footer">
          À propos · Contact · Confidentialité
        </footer>

      </div>
    );
  }
}

function Accueil(props) {
  const navigate = useNavigate();

  return (
    <AccueilClass
      {...props}
      navigate={navigate}
    />
  );
}

export default Accueil;