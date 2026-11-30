
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Authentification from "./Authentification";
import Accueil from "./Accueil";
import Professionnels from "./Professionnels";
import Profil from "./Profil";
import Reservation from "./Reservation";
import RendezVous from "./RendezVous";
import EspaceInfirmier from "./EspaceInfirmier";
import MonCompte from "./MonCompte";
import Contact from "./Contact";
import APropos from "./Propos";
import Confidentialite from "./Confidentialite";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Authentification />} />
        <Route path="/accueil" element={<Accueil />} />
        <Route path="/professionnels" element={<Professionnels />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/rendez-vous" element={<RendezVous />} />
        <Route path="/espace-infirmier" element={<EspaceInfirmier />} />
        <Route path="/mon-compte" element={<MonCompte />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/a-propos" element={<APropos />} />
        <Route path="/confidentialite" element={<Confidentialite />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
