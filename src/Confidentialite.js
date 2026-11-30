
import React from "react";
import { Link } from "react-router-dom";

class Confidentialite extends React.Component {
  render() {
    return (
      <div className="confidentialite-page">

        <style>{`
          * {
            box-sizing: border-box;
          }

          .confidentialite-page {
            min-height: 100vh;
            background: #F0F7F6;
            font-family: Arial, sans-serif;
            color: #164E57;
          }

          .conf-header {
            background: white;
            min-height: 85px;
            padding: 20px 6%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 4px solid #087F8C;
          }

          .conf-logo {
            font-size: 28px;
            font-weight: bold;
            color: #087F8C;
          }

          .conf-nav {
            display: flex;
            gap: 25px;
          }

          .conf-nav a {
            color: #164E57;
            text-decoration: none;
            font-weight: bold;
          }

          .conf-hero {
            text-align: center;
            padding: 60px 20px;
            background: #EAF5F4;
          }

          .conf-hero h1 {
            font-size: 36px;
            margin-bottom: 15px;
          }

          .conf-hero p {
            max-width: 750px;
            margin: auto;
            color: #647579;
            line-height: 1.8;
          }

          .conf-container {
            max-width: 1000px;
            margin: auto;
            padding: 45px 25px;
          }

          .conf-section {
            background: white;
            padding: 28px;
            margin-bottom: 22px;
            border-radius: 16px;
            box-shadow: 0 5px 18px rgba(0,0,0,0.06);
          }

          .conf-section h2 {
            color: #087F8C;
            margin-top: 0;
            font-size: 21px;
          }

          .conf-section p,
          .conf-section li {
            color: #647579;
            font-size: 16px;
            line-height: 1.9;
          }

          .conf-section ul {
            padding-left: 25px;
          }

          .conf-footer {
            background: #164E57;
            color: white;
            text-align: center;
            padding: 25px;
            line-height: 1.8;
          }

          @media(max-width: 700px) {
            .conf-header {
              flex-direction: column;
              gap: 18px;
            }

            .conf-nav {
              flex-wrap: wrap;
              justify-content: center;
              gap: 15px;
            }

            .conf-hero h1 {
              font-size: 28px;
            }

            .conf-section {
              padding: 22px;
            }
          }
        `}</style>

        {/* HEADER */}
        <header className="conf-header">

          <div className="conf-logo">
            ♥ TibbiHome
          </div>

          <nav className="conf-nav">
            <Link to="/accueil">Accueil</Link>
            <Link to="/a-propos">À propos</Link>
            <Link to="/contact">Contact</Link>
          </nav>

        </header>

        {/* PRESENTATION */}
        <section className="conf-hero">

          <h1>Politique de confidentialité</h1>

          <p>
            La protection de vos informations personnelles
            est importante pour TibbiHome. Découvrez comment
            notre plateforme traite les informations fournies
            lors de son utilisation.
          </p>

        </section>

        <main className="conf-container">

          <section className="conf-section">
            <h2>1. Informations collectées</h2>

            <p>
              Dans le cadre de la démonstration de TibbiHome,
              certaines informations peuvent être saisies par
              les utilisateurs, notamment le nom, l'adresse e-mail,
              le numéro de téléphone et la ville.
            </p>
          </section>

          <section className="conf-section">
            <h2>2. Utilisation des informations</h2>

            <p>
              Les informations saisies servent à illustrer
              les fonctionnalités de la plateforme, notamment
              la création de compte, la consultation des profils
              professionnels et les demandes de rendez-vous.
            </p>
          </section>

          <section className="conf-section">
            <h2>3. Conservation des données</h2>

            <p>
              Cette version de TibbiHome est une démonstration
              Front-End. Certaines données peuvent être conservées
              dans le stockage local du navigateur (localStorage).
              Elles ne sont pas automatiquement transmises à un
              serveur central.
            </p>
          </section>

          <section className="conf-section">
            <h2>4. Protection des informations</h2>

            <p>
              Les utilisateurs doivent éviter de saisir des
              informations sensibles ou confidentielles dans
              cette version de démonstration. Le stockage local
              du navigateur ne constitue pas une solution de
              sécurité adaptée à un service médical réel.
            </p>
          </section>

          <section className="conf-section">
            <h2>5. Partage des informations</h2>

            <p>
              Cette version Front-End ne prévoit pas de partage
              automatique des informations avec des tiers.
              Les données restent liées au navigateur utilisé,
              sous réserve des fonctionnalités de l'appareil
              et des actions de l'utilisateur.
            </p>
          </section>

          <section className="conf-section">
            <h2>6. Vos droits</h2>

            <p>
              Pour une mise en service réelle, les utilisateurs
              devront disposer d'informations claires sur leurs
              droits relatifs à leurs données personnelles,
              notamment l'accès, la rectification et la suppression,
              conformément à la réglementation applicable.
            </p>
          </section>

          <section className="conf-section">
            <h2>7. Contact</h2>

            <p>
              Pour toute question concernant cette politique
              de confidentialité, vous pouvez contacter
              l'équipe TibbiHome à l'adresse suivante :
            </p>

            <p>
              <strong>moustaphabouhahmed@gmail.com</strong>
            </p>
          </section>

        </main>

        {/* FOOTER */}
        <footer className="conf-footer">

          <strong>♥ TibbiHome</strong>

          <p>Votre santé, notre priorité.</p>

          <p>© 2026 TibbiHome. Tous droits réservés.</p>

        </footer>

      </div>
    );
  }
}

export default Confidentialite;
