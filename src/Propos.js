
import React from "react";
import { Link } from "react-router-dom";
import moustapha from "./assets/moustapha.png.jpeg";

class APropos extends React.Component {
  render() {
    return (
      <div className="apropos-page">

        
<style>{`
  * {
    box-sizing: border-box;
  }

  .apropos-page {
    min-height: 100vh;
    background: #F0F7F6;
    font-family: Arial, sans-serif;
    color: #164E57;
  }

  .apropos-header {
    background: white;
    min-height: 85px;
    padding: 20px 6%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 4px solid #087F8C;
  }

  .apropos-logo {
    font-size: 28px;
    font-weight: bold;
    color: #087F8C;
  }

  .apropos-nav {
    display: flex;
    gap: 25px;
  }

  .apropos-nav a {
    color: #164E57;
    text-decoration: none;
    font-weight: bold;
  }

  .apropos-hero {
    text-align: center;
    padding: 65px 20px;
    background: #EAF5F4;
  }

  .apropos-hero h1 {
    font-size: 38px;
    margin-bottom: 18px;
  }

  .apropos-hero p {
    max-width: 750px;
    margin: auto;
    line-height: 1.8;
    color: #647579;
    font-size: 17px;
  }

  .apropos-container {
    max-width: 1100px;
    margin: auto;
    padding: 50px 25px;
  }

  .apropos-section {
    background: white;
    padding: 30px;
    margin-bottom: 25px;
    border-radius: 16px;
    box-shadow: 0 5px 18px rgba(0,0,0,0.06);
  }

  .apropos-section h2 {
    color: #087F8C;
    margin-top: 0;
    margin-bottom: 15px;
  }

  .apropos-section p {
    line-height: 1.9;
    color: #647579;
    font-size: 16px;
  }

  .apropos-services {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-top: 25px;
  }

  .apropos-service {
    background: white;
    padding: 25px;
    border-radius: 15px;
    text-align: center;
    box-shadow: 0 5px 18px rgba(0,0,0,0.06);
  }

  .apropos-service .icon {
    font-size: 38px;
    margin-bottom: 12px;
  }

  .apropos-service h3 {
    color: #164E57;
  }

  .apropos-service p {
    color: #647579;
    line-height: 1.6;
  }

  /* PRESENTATION DU DEVELOPPEUR */

  .apropos-developpeur {
    display: flex;
    align-items: center;
    gap: 40px;
    background: white;
    padding: 35px;
    margin-top: 40px;
    border-radius: 16px;
    box-shadow: 0 5px 18px rgba(0,0,0,0.06);
  }

  /* PHOTO COMPLETE SANS RECADRAGE */

  .apropos-photo {
    width: 260px;
    height: auto;
    max-height: 380px;
    object-fit: contain;
    object-position: center;
    border-radius: 16px;
    border: 4px solid #EAF5F4;
    background: #EAF5F4;
    flex-shrink: 0;
    display: block;
  }

  .apropos-developpeur-texte {
    flex: 1;
  }

  .apropos-developpeur-texte h2 {
    color: #087F8C;
    margin-top: 0;
    margin-bottom: 18px;
    font-size: 27px;
  }

  .apropos-developpeur-texte h3 {
    color: #164E57;
    font-size: 20px;
    margin-bottom: 15px;
  }

  .apropos-developpeur-texte p {
    color: #647579;
    font-size: 16px;
    line-height: 1.9;
    margin-bottom: 15px;
  }

  .apropos-profil-label {
    display: inline-block;
    background: #EAF5F4;
    color: #087F8C;
    padding: 9px 16px;
    border-radius: 20px;
    font-weight: bold;
    font-size: 14px;
    margin-top: 5px;
  }

  .apropos-cta {
    text-align: center;
    padding: 45px 20px;
    background: #EAF5F4;
  }

  .apropos-button {
    display: inline-block;
    margin-top: 15px;
    padding: 14px 30px;
    background: #087F8C;
    color: white;
    text-decoration: none;
    border-radius: 30px;
    font-weight: bold;
  }

  .apropos-button:hover {
    background: #164E57;
  }

  .apropos-footer {
    background: #164E57;
    color: white;
    text-align: center;
    padding: 25px;
    line-height: 1.8;
  }

  /* RESPONSIVE */

  @media(max-width: 700px) {
    .apropos-header {
      flex-direction: column;
      gap: 18px;
    }

    .apropos-nav {
      flex-wrap: wrap;
      justify-content: center;
      gap: 15px;
    }

    .apropos-hero h1 {
      font-size: 29px;
    }

    .apropos-services {
      grid-template-columns: 1fr;
    }

    .apropos-section {
      padding: 22px;
    }

    .apropos-developpeur {
      flex-direction: column;
      text-align: center;
      padding: 22px;
      gap: 25px;
    }

    .apropos-photo {
      width: 220px;
      height: auto;
      max-height: 320px;
    }

    .apropos-developpeur-texte h2 {
      font-size: 24px;
    }
  }
`}</style>


        {/* HEADER */}
        <header className="apropos-header">

          <div className="apropos-logo">
            ♥ TibbiHome
          </div>

          <nav className="apropos-nav">
            <Link to="/accueil">Accueil</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/confidentialite">Confidentialité</Link>
          </nav>

        </header>

        {/* PRESENTATION */}
        <section className="apropos-hero">

          <h1>À propos de TibbiHome</h1>

          <p>
            TibbiHome est une plateforme dédiée à la mise en relation
            entre les patients et les professionnels infirmiers,
            afin de faciliter l'accès aux soins à domicile.
          </p>

        </section>

        <main className="apropos-container">

          {/* QUI SOMMES-NOUS */}
          <section className="apropos-section">

            <h2>Qui sommes-nous ?</h2>

            <p>
              TibbiHome est une solution numérique qui permet aux
              patients et à leurs familles de rechercher des
              professionnels infirmiers et de faciliter
              l'organisation des soins à domicile.
            </p>

            <p>
              Notre plateforme propose un espace simple permettant
              de consulter les profils des professionnels, de découvrir
              les soins proposés et de gérer les demandes de rendez-vous.
            </p>

          </section>

          {/* MISSION */}
          <section className="apropos-section">

            <h2>Notre mission</h2>

            <p>
              Notre mission est de simplifier l'accès aux soins
              infirmiers à domicile en facilitant la communication
              entre les patients et les professionnels de santé.
              Nous souhaitons rendre cette recherche plus simple,
              plus pratique et plus accessible.
            </p>

          </section>

          {/* SERVICES */}
          <section>

            <h2>Nos services</h2>

            <div className="apropos-services">

              <div className="apropos-service">
                <div className="icon">🔎</div>
                <h3>Recherche de professionnels</h3>
                <p>
                  Rechercher des professionnels infirmiers
                  selon la ville et les soins proposés.
                </p>
              </div>

              <div className="apropos-service">
                <div className="icon">📅</div>
                <h3>Réservation</h3>
                <p>
                  Effectuer une demande de rendez-vous
                  pour organiser des soins à domicile.
                </p>
              </div>

              <div className="apropos-service">
                <div className="icon">👨‍⚕️</div>
                <h3>Espace professionnel</h3>
                <p>
                  Permettre aux infirmiers de gérer leur profil
                  et de consulter leurs demandes de rendez-vous.
                </p>
              </div>

            </div>

          </section>

          {/* DEVELOPPEUR DU PROJET */}
          <section className="apropos-developpeur">

           <img
           src={moustapha}
            alt="Moustapha Ahmed Bouh"
              className="apropos-photo"
                                    />

            <div className="apropos-developpeur-texte">

              <h2>Le développeur du projet</h2>

              <h3>Moustapha Ahmed Bouh </h3>

              <span className="apropos-profil-label">
                Étudiant en deuxième année CDL
              </span>

              <p>
                Je suis étudiant en deuxième année de Conception
                et Développement Logiciel (CDL), passionné par
                l'informatique, le développement web et les
                nouvelles technologies.
              </p>

              <p>
                À travers TibbiHome, j'ai souhaité mettre en pratique
                mes compétences en conception et développement
                Front-End pour réaliser une plateforme qui facilite
                la mise en relation entre les patients et les
                professionnels infirmiers.
              </p>

              <p>
                Ce projet représente une occasion de développer
                mes compétences techniques, ma créativité et ma
                capacité à concevoir des solutions numériques
                répondant à des besoins réels.
              </p>

            </div>

          </section>

        </main>

        {/* ACTION */}
        <section className="apropos-cta">

          <h2>Bienvenue chez TibbiHome</h2>

          <p>
            Découvrez une nouvelle manière de faciliter
            l'organisation des soins à domicile.
          </p>

          <Link to="/accueil" className="apropos-button">
            Découvrir la plateforme
          </Link>

        </section>

        {/* FOOTER */}
        <footer className="apropos-footer">

          <strong>♥ TibbiHome</strong>

          <p>Votre santé, notre priorité.</p>

          <p>© 2026 TibbiHome. Tous droits réservés.</p>

        </footer>

      </div>
    );
  }
}

export default APropos;
