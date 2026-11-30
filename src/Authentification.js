
import React, { Component } from "react";
import { Navigate, Link } from "react-router-dom";

class Authentification extends Component {
  constructor(props) {
    super(props);

    this.state = {
      page: "connexion",
      role: "patient",
      redirectTo: null,
      nom: "",
      ville: "",
      email: "",
      telephone: "",
      password: "",
      confirmPassword: "",
      autorisation: "",
      diplome: null,
      soins: "",
      remember: false,
      showPassword: false
    };
  }

  // Gérer les champs du formulaire
  handleChange = (event) => {
    const { name, value, type, checked, files } = event.target;

    this.setState({
      [name]:
        type === "checkbox"
          ? checked
          : type === "file"
          ? files[0]
          : value
    });
  };

  // Connexion
  handleLogin = (event) => {
    event.preventDefault();

    const { email, password } = this.state;

    if (!email || !password) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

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

    // Vérifier les identifiants
    const utilisateur = utilisateurs.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );

    if (!utilisateur) {
      alert("Adresse e-mail ou mot de passe incorrect.");
      return;
    }

    // Enregistrer la session
    const session = {
      id: utilisateur.id,
      nom: utilisateur.nom,
      email: utilisateur.email,
      telephone: utilisateur.telephone,
      ville: utilisateur.ville,
      role: utilisateur.role,
      autorisation: utilisateur.autorisation || "",
      soins: utilisateur.soins || ""
    };

    localStorage.setItem(
      "tibbiUtilisateurConnecte",
      JSON.stringify(session)
    );

    alert("Connexion réussie !");

    // Redirection selon le rôle
    this.setState({
      redirectTo:
        utilisateur.role === "infirmier"
          ? "/espace-infirmier"
          : "/accueil"
    });
  };

  // Inscription
  handleRegister = (event) => {
    event.preventDefault();

    const {
      nom,
      ville,
      email,
      telephone,
      password,
      confirmPassword,
      role,
      autorisation,
      diplome,
      soins
    } = this.state;

    // Vérification des champs
    if (
      !nom.trim() ||
      !ville.trim() ||
      !email.trim() ||
      !telephone.trim() ||
      !password ||
      !confirmPassword
    ) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    if (password.length < 6) {
      alert("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Les mots de passe ne correspondent pas.");
      return;
    }

    // Vérification des informations infirmier
    if (
      role === "infirmier" &&
      (!autorisation.trim() || !diplome || !soins.trim())
    ) {
      alert("Veuillez compléter les informations professionnelles.");
      return;
    }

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

    // Vérifier si l'e-mail existe déjà
    const emailExiste = utilisateurs.some(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (emailExiste) {
      alert("Cette adresse e-mail possède déjà un compte.");
      return;
    }

    // Créer le nouveau compte
    const nouvelUtilisateur = {
      id: Date.now(),
      nom: nom.trim(),
      ville: ville.trim(),
      email: email.trim().toLowerCase(),
      telephone: telephone.trim(),
      password: password,
      role: role,
      autorisation:
        role === "infirmier" ? autorisation.trim() : "",
      nomDiplome:
        role === "infirmier" ? diplome.name : "",
      soins:
        role === "infirmier" ? soins.trim() : ""
    };

    // Enregistrer le compte
    utilisateurs.push(nouvelUtilisateur);

    localStorage.setItem(
      "tibbiUtilisateurs",
      JSON.stringify(utilisateurs)
    );

    // Connecter automatiquement le nouveau compte
    const session = {
      id: nouvelUtilisateur.id,
      nom: nouvelUtilisateur.nom,
      email: nouvelUtilisateur.email,
      telephone: nouvelUtilisateur.telephone,
      ville: nouvelUtilisateur.ville,
      role: nouvelUtilisateur.role,
      autorisation: nouvelUtilisateur.autorisation,
      soins: nouvelUtilisateur.soins
    };

    localStorage.setItem(
      "tibbiUtilisateurConnecte",
      JSON.stringify(session)
    );

    alert("Votre compte a été créé avec succès !");

    // Rediriger selon le type de compte
    this.setState({
      redirectTo:
        role === "infirmier"
          ? "/espace-infirmier"
          : "/accueil"
    });
  };

  render() {
    // Redirection automatique
    if (this.state.redirectTo) {
      return (
        <Navigate
          to={this.state.redirectTo}
          replace
        />
      );
    }

    const { page, role } = this.state;

    return (
      <div className="tibbi-auth">

        <style>{`

          * {
            box-sizing: border-box;
          }

          .tibbi-auth {
            min-height: 100vh;
            background: #F0F7F6;
            font-family: Arial, sans-serif;
            color: #164E57;
          }

          .auth-header {
            height: 85px;
            background: white;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 6%;
            border-bottom: 4px solid #087F8C;
          }

          .auth-logo {
            font-size: 30px;
            font-weight: bold;
            color: #087F8C;
          }

          .auth-nav {
            display: flex;
            gap: 30px;
            font-size: 15px;
          }

          .auth-nav a {
            color: #164E57;
            text-decoration: none;
            font-weight: bold;
          }

          .auth-content {
            min-height: calc(100vh - 145px);
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 20px;
            padding: 35px 5%;
            background:
              linear-gradient(
                rgba(221, 244, 246, 0.72),
                rgba(221, 244, 246, 0.72)
              );
          }

          .auth-photo {
            width: 27%;
            max-width: 340px;
            height: 590px;
            object-fit: cover;
            border-radius: 20px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.12);
          }

          .auth-card {
            background: white;
            width: 420px;
            min-height: 550px;
            padding: 35px;
            border-radius: 20px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.12);
          }

          .auth-card h1 {
            text-align: center;
            font-size: 29px;
            color: #164E57;
            margin: 10px 0;
          }

          .auth-subtitle {
            text-align: center;
            color: #647579;
            margin-bottom: 30px;
          }

          .auth-icon {
            text-align: center;
            font-size: 43px;
            color: #087F8C;
          }

          .auth-group {
            display: flex;
            flex-direction: column;
            margin-bottom: 18px;
          }

          .auth-group label {
            font-weight: bold;
            margin-bottom: 8px;
            color: #164E57;
          }

          .auth-group input {
            width: 100%;
            padding: 14px;
            border: 1px solid #D7E2E0;
            border-radius: 10px;
            outline: none;
            font-size: 15px;
            background: #fff;
          }

          .auth-group input:focus {
            border-color: #087F8C;
            box-shadow: 0 0 0 2px rgba(8,127,140,0.12);
          }

          .auth-button {
            width: 100%;
            padding: 15px;
            background: #087F8C;
            color: white;
            border: none;
            border-radius: 30px;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
            margin-top: 12px;
            transition: 0.3s;
          }

          .auth-button:hover {
            background: #164E57;
            transform: translateY(-2px);
          }

          .auth-switch {
            text-align: center;
            margin-top: 25px;
            color: #647579;
          }

          .auth-link {
            color: #087F8C;
            font-weight: bold;
            border: none;
            background: none;
            cursor: pointer;
            font-size: 15px;
          }

          .auth-options {
            display: flex;
            gap: 12px;
            margin-bottom: 25px;
          }

          .auth-role {
            flex: 1;
            padding: 16px 8px;
            border: 1px solid #D7E2E0;
            border-radius: 12px;
            background: white;
            cursor: pointer;
            color: #164E57;
          }

          .auth-role.selected {
            border: 2px solid #087F8C;
            background: #EAF5F4;
          }

          .auth-role strong,
          .auth-role span {
            display: block;
            margin: 5px;
          }

          .auth-role span {
            font-size: 12px;
          }

          .auth-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0 12px;
          }

          .auth-nurse {
            background: #EAF5F4;
            border-radius: 12px;
            padding: 15px;
            margin: 12px 0;
          }

          .auth-nurse h3 {
            margin-top: 0;
            font-size: 16px;
          }

          .auth-remember {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 13px;
            margin: 15px 0;
          }

          .auth-footer {
            background: #164E57;
            color: white;
            min-height: 60px;
            padding: 20px 5%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            font-size: 13px;
          }

          @media(max-width: 1050px) {
            .auth-photo {
              display: none;
            }

            .auth-card {
              width: 100%;
              max-width: 500px;
            }
          }

          @media(max-width: 600px) {
            .auth-header {
              height: auto;
              padding: 20px;
              justify-content: center;
            }

            .auth-logo {
              font-size: 25px;
            }

            .auth-nav {
              display: none;
            }

            .auth-content {
              padding: 20px 12px;
            }

            .auth-card {
              padding: 23px 17px;
            }

            .auth-card h1 {
              font-size: 24px;
            }

            .auth-grid {
              grid-template-columns: 1fr;
            }

            .auth-options {
              flex-direction: column;
            }

            .auth-footer {
              flex-direction: column;
              text-align: center;
            }

          }

        `}</style>

        {/* HEADER */}
        <header className="auth-header">

          <div className="auth-logo">
            ♥ TibbiHome
          </div>

     <nav className="auth-nav">
  <Link to="/accueil">Accueil</Link>
  <Link to="/a-propos">À propos</Link>
  <Link to="/contact">Contact</Link>
  <Link to="/confidentialite">Confidentialité</Link>
</nav>

        </header>

        {/* CONTENU PRINCIPAL */}
        <main className="auth-content">

          {/* PHOTO MEDECIN */}
          <img
            className="auth-photo"
            src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85"
            alt="Médecin professionnel"
          />

          {/* FORMULAIRE CONNEXION */}
          {page === "connexion" && (

            <section className="auth-card">

              <div className="auth-icon">♥</div>

              <h1>Se connecter</h1>

              <p className="auth-subtitle">
                Accédez à votre compte TibbiHome
              </p>

              <form onSubmit={this.handleLogin}>

                <div className="auth-group">
                  <label>Adresse e-mail</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="vous@exemple.ma"
                    value={this.state.email}
                    onChange={this.handleChange}
                    required
                  />
                </div>

                <div className="auth-group">
                  <label>Mot de passe</label>

                  <input
                    type="password"
                    name="password"
                    placeholder="Votre mot de passe"
                    value={this.state.password}
                    onChange={this.handleChange}
                    required
                  />
                </div>

                <div className="auth-remember">

                  <input
                    type="checkbox"
                    name="remember"
                    checked={this.state.remember}
                    onChange={this.handleChange}
                  />

                  <label>Se souvenir de moi</label>

                </div>

                <button
                  type="submit"
                  className="auth-button"
                >
                  Se connecter
                </button>

              </form>

              <p className="auth-switch">
                Pas encore de compte ?

                <button
                  type="button"
                  className="auth-link"
                  onClick={() =>
                    this.setState({ page: "inscription" })
                  }
                >
                  Créer un compte
                </button>
              </p>

            </section>
          )}

          {/* FORMULAIRE INSCRIPTION */}
          {page === "inscription" && (

            <section className="auth-card">

              <div className="auth-icon">♥</div>

              <h1>Créer un compte</h1>

              <p className="auth-subtitle">
                Rejoignez la communauté TibbiHome
              </p>

              <p>
                <strong>Vous êtes :</strong>
              </p>

              <div className="auth-options">

                <button
                  type="button"
                  className={
                    role === "patient"
                      ? "auth-role selected"
                      : "auth-role"
                  }
                  onClick={() =>
                    this.setState({ role: "patient" })
                  }
                >
                  <strong>Je cherche un infirmier</strong>
                  <span>Patient ou famille</span>
                </button>

                <button
                  type="button"
                  className={
                    role === "infirmier"
                      ? "auth-role selected"
                      : "auth-role"
                  }
                  onClick={() =>
                    this.setState({ role: "infirmier" })
                  }
                >
                  <strong>Je suis infirmier</strong>
                  <span>Professionnel de santé</span>
                </button>

              </div>

              <form onSubmit={this.handleRegister}>

                <div className="auth-grid">

                  <div className="auth-group">
                    <label>Nom complet</label>

                    <input
                      type="text"
                      name="nom"
                      placeholder="Votre nom"
                      value={this.state.nom}
                      onChange={this.handleChange}
                      required
                    />
                  </div>

                  <div className="auth-group">
                    <label>Ville</label>

                    <input
                      type="text"
                      name="ville"
                      placeholder="Votre ville"
                      value={this.state.ville}
                      onChange={this.handleChange}
                      required
                    />
                  </div>

                  <div className="auth-group">
                    <label>E-mail</label>

                    <input
                      type="email"
                      name="email"
                      placeholder="Votre e-mail"
                      value={this.state.email}
                      onChange={this.handleChange}
                      required
                    />
                  </div>

                  <div className="auth-group">
                    <label>Téléphone</label>

                    <input
                      type="tel"
                      name="telephone"
                      placeholder="Votre téléphone"
                      value={this.state.telephone}
                      onChange={this.handleChange}
                      required
                    />
                  </div>

                  <div className="auth-group">
                    <label>Mot de passe</label>

                    <input
                      type="password"
                      name="password"
                      placeholder="Mot de passe"
                      value={this.state.password}
                      onChange={this.handleChange}
                      required
                    />
                  </div>

                  <div className="auth-group">
                    <label>Confirmer</label>

                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder="Confirmer le mot de passe"
                      value={this.state.confirmPassword}
                      onChange={this.handleChange}
                      required
                    />
                  </div>

                </div>

                {/* INFORMATIONS INFIRMIER */}
                {role === "infirmier" && (

                  <div className="auth-nurse">

                    <h3>Informations professionnelles</h3>

                    <div className="auth-group">
                      <label>Numéro d'autorisation</label>

                      <input
                        type="text"
                        name="autorisation"
                        value={this.state.autorisation}
                        onChange={this.handleChange}
                        required
                      />
                    </div>

                    <div className="auth-group">
                      <label>Diplôme professionnel</label>

                      <input
                        type="file"
                        name="diplome"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={this.handleChange}
                        required
                      />
                    </div>

                    <div className="auth-group">
                      <label>Soins proposés</label>

                      <input
                        type="text"
                        name="soins"
                        placeholder="Pansements, injections..."
                        value={this.state.soins}
                        onChange={this.handleChange}
                        required
                      />
                    </div>

                  </div>
                )}

                <button
                  type="submit"
                  className="auth-button"
                >
                  Créer mon compte
                </button>

              </form>

              <p className="auth-switch">
                Déjà un compte ?

                <button
                  type="button"
                  className="auth-link"
                  onClick={() =>
                    this.setState({ page: "connexion" })
                  }
                >
                  Se connecter
                </button>
              </p>

            </section>
          )}

          {/* PHOTO INFIRMIERE */}
          <img
            className="auth-photo"
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85"
            alt="Professionnelle de santé"
          />

        </main>

        {/* FOOTER */}
        <footer className="auth-footer">

          <strong>♥ TibbiHome</strong>

          <span>Votre santé, notre priorité</span>

          <span>© 2026 TibbiHome. Tous droits réservés.</span>

        </footer>

      </div>
    );
  }
}

export default Authentification;
