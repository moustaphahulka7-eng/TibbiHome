
import React, { Component } from "react";
import { Link } from "react-router-dom";

class Contact extends Component {
  constructor(props) {
    super(props);

    this.state = {
      nom: "",
      email: "",
      sujet: "",
      message: ""
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;

    this.setState({
      [name]: value
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    const { nom, email, sujet, message } = this.state;

    const destinataire = "moustaphabouhahmed@gmail.com";

    const corps = `
Nom : ${nom}
E-mail : ${email}

Message :
${message}
    `;

    const lien = `mailto:${destinataire}?subject=${encodeURIComponent(
      sujet
    )}&body=${encodeURIComponent(corps)}`;

    window.location.href = lien;
  };

  render() {
    return (
      <div className="contact-page">

        <style>{`
          .contact-page {
            min-height: 100vh;
            background: #F0F7F6;
            font-family: Arial, sans-serif;
            color: #164E57;
          }

          .contact-header {
            background: white;
            padding: 20px 8%;
            border-bottom: 3px solid #087F8C;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .contact-logo {
            color: #087F8C;
            font-size: 25px;
            font-weight: bold;
          }

          .contact-header a {
            color: #087F8C;
            text-decoration: none;
            font-weight: bold;
          }

          .contact-content {
            max-width: 1000px;
            margin: 45px auto;
            padding: 0 20px;
          }

          .contact-title {
            text-align: center;
            margin-bottom: 35px;
          }

          .contact-title h1 {
            color: #164E57;
            font-size: 30px;
          }

          .contact-title p {
            color: #647579;
          }

          .contact-layout {
            display: grid;
            grid-template-columns: 0.8fr 1.2fr;
            gap: 25px;
          }

          .contact-info,
          .contact-form {
            background: white;
            padding: 28px;
            border-radius: 15px;
            box-shadow: 0 5px 18px rgba(0,0,0,0.06);
          }

          .contact-info h2,
          .contact-form h2 {
            margin-top: 0;
            color: #087F8C;
            font-size: 21px;
          }

          .contact-item {
            margin: 25px 0;
            line-height: 1.7;
          }

          .contact-item strong {
            display: block;
            margin-bottom: 5px;
          }

          .contact-item p {
            color: #647579;
            margin: 0;
            overflow-wrap: anywhere;
          }

          .contact-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 17px;
          }

          .contact-group label {
            font-weight: bold;
            font-size: 14px;
          }

          .contact-group input,
          .contact-group textarea {
            padding: 12px;
            border: 1px solid #D7E2E0;
            border-radius: 8px;
            font-family: Arial, sans-serif;
            font-size: 14px;
            outline: none;
          }

          .contact-group input:focus,
          .contact-group textarea:focus {
            border-color: #087F8C;
          }

          .contact-group textarea {
            min-height: 130px;
            resize: vertical;
          }

          .contact-button {
            width: 100%;
            padding: 14px;
            background: #087F8C;
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 15px;
            font-weight: bold;
            cursor: pointer;
          }

          .contact-button:hover {
            background: #164E57;
          }

          .contact-footer {
            background: #164E57;
            color: white;
            text-align: center;
            padding: 20px;
            margin-top: 50px;
          }

          @media(max-width: 700px) {
            .contact-layout {
              grid-template-columns: 1fr;
            }

            .contact-header {
              padding: 18px;
            }

            .contact-title h1 {
              font-size: 24px;
            }
          }
        `}</style>

        <header className="contact-header">
          <div className="contact-logo">♥ TibbiHome</div>

          <Link to="/accueil">
            Retour à l'accueil
          </Link>
        </header>

        <main className="contact-content">

          <div className="contact-title">
            <h1>Contactez-nous</h1>
            <p>
              Une question ou besoin d'informations ?
              Notre équipe est à votre écoute.
            </p>
          </div>

          <div className="contact-layout">

            <section className="contact-info">
              <h2>Nos coordonnées</h2>

              <div className="contact-item">
                <strong>✉ Adresse e-mail</strong>
                <p>moustaphabouhahmed@gmail.com</p>
              </div>

              <div className="contact-item">
                <strong>📍 Localisation</strong>
                <p>Maroc</p>
              </div>

              <div className="contact-item">
                <strong>♥ TibbiHome</strong>
                <p>
                  Votre santé, notre priorité.
                  Nous vous accompagnons dans
                  la recherche de soins à domicile.
                </p>
              </div>
            </section>

            <section className="contact-form">
              <h2>Envoyez-nous un message</h2>

              <form onSubmit={this.handleSubmit}>

                <div className="contact-group">
                  <label>Nom complet</label>
                  <input
                    type="text"
                    name="nom"
                    value={this.state.nom}
                    onChange={this.handleChange}
                    placeholder="Votre nom"
                    required
                  />
                </div>

                <div className="contact-group">
                  <label>Adresse e-mail</label>
                  <input
                    type="email"
                    name="email"
                    value={this.state.email}
                    onChange={this.handleChange}
                    placeholder="Votre adresse e-mail"
                    required
                  />
                </div>

                <div className="contact-group">
                  <label>Sujet</label>
                  <input
                    type="text"
                    name="sujet"
                    value={this.state.sujet}
                    onChange={this.handleChange}
                    placeholder="Sujet de votre demande"
                    required
                  />
                </div>

                <div className="contact-group">
                  <label>Message</label>
                  <textarea
                    name="message"
                    value={this.state.message}
                    onChange={this.handleChange}
                    placeholder="Écrivez votre message..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="contact-button"
                >
                  Envoyer le message
                </button>

              </form>
            </section>

          </div>
        </main>

        <footer className="contact-footer">
          ♥ TibbiHome — Votre santé, notre priorité.
        </footer>

      </div>
    );
  }
}

export default Contact;
