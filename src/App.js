import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import './App.css';

// Import des composants de liste
import LibelleCiviliteList from './pages/LibelleCivilite/LibelleCiviliteList';
import TypeProspectList from './pages/TypeProspect/TypeProspectList';
import ProprioList from './pages/proprio/ProprioList';
import TypeVehiculeList from './pages/TypeVehicule/TypeVehiculeList';
import EnergieList from './pages/energie/EnergieList';
import VoitureList from './pages/voiture/VoitureList';
import TypeVentesList from './pages/TypeVentes/TypeVentesList';
import FicheVenteList from './pages/ficheVente/FicheVenteList';
import FicheTechniqueList from './pages/ficheTechnique/FicheTechniqueList';
import CompteAffaireList from './pages/compteAffaire/CompteAffaireList';
import CompteEvenementList from './pages/compteEvenement/CompteEvenementList';
import OrigineEvenementList from './pages/OrigineEvenement/OrigineEvenementList';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="content">
          <Routes>
            <Route path="/" element={
              <div>
                <h1>Bienvenue dans l'application de gestion de voitures</h1>
                <p>Utilisez la barre de navigation pour accéder aux différentes tables de la base de données.</p>
              </div>
            } />
            
            {/* Routes Propriétaires */}
            <Route path="/proprietaires" element={<ProprioList />} />
            <Route path="/libelle-civilite" element={<LibelleCiviliteList />} />
            <Route path="/type-prospect" element={<TypeProspectList />} />
            
            {/* Routes Voitures */}
            <Route path="/voiture" element={<VoitureList />} />
            <Route path="/type-vehicule" element={<TypeVehiculeList />} />
            <Route path="/energie" element={<EnergieList />} />
            
            {/* Routes Fiche Vente */}
            <Route path="/fiche-vente" element={<FicheVenteList />} />
            <Route path="/type-ventes" element={<TypeVentesList />} />
            
            {/* Routes Fiche Technique */}
            <Route path="/fiche-technique" element={<FicheTechniqueList />} />
            <Route path="/compte-affaire" element={<CompteAffaireList />} />
            <Route path="/compte-evenement" element={<CompteEvenementList />} />
            <Route path="/origine-evenement" element={<OrigineEvenementList />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
