import React, { useState } from 'react';
import ListComponent from '../../components/common/ListComponent';
import FicheTechniqueForm from './FicheTechniqueForm';

const FicheTechniqueList = () => {
  // Sample data for related tables (would come from API in real app)
  const energies = [
    { idenergie: 1, nomEnergie: 'Essence' },
    { idenergie: 2, nomEnergie: 'Diesel' },
    { idenergie: 3, nomEnergie: 'Électrique' },
    { idenergie: 4, nomEnergie: 'Hybride' },
    { idenergie: 5, nomEnergie: 'GPL' }
  ];

  const typeVehicules = [
    { idTypeVehicule: 1, nomTypeVehicule: 'Berline' },
    { idTypeVehicule: 2, nomTypeVehicule: 'SUV' },
    { idTypeVehicule: 3, nomTypeVehicule: 'Break' },
    { idTypeVehicule: 4, nomTypeVehicule: 'Coupé' },
    { idTypeVehicule: 5, nomTypeVehicule: 'Cabriolet' }
  ];

  const typeVentes = [
    { idTypesVentes: 1, nomTypeVente: 'Vente Neuf' },
    { idTypesVentes: 2, nomTypeVente: 'Vente Occasion' },
    { idTypesVentes: 3, nomTypeVente: 'Leasing' },
    { idTypesVentes: 4, nomTypeVente: 'Location Longue Durée' }
  ];

  const voitures = [
    { immatriculation: 'AB-123-CD', marque: 'Renault', modele: 'Clio' },
    { immatriculation: 'EF-456-GH', marque: 'Peugeot', modele: '308' }
  ];

  const comptesAffaire = [
    { idcompteAffaire: '1', nomCompteAffaire: 'Concession Auto Premium' },
    { idcompteAffaire: '2', nomCompteAffaire: 'Garage Central' }
  ];

  const comptesEvenement = [
    { idcompteEvenement: '1', nomCompteEvenement: 'Salon Automobile' },
    { idcompteEvenement: '2', nomCompteEvenement: 'Site Web' }
  ];

  const originesEvenement = [
    { idOrigineEvenement: 1, nomOrigineEvenement: 'Salon Automobile' },
    { idOrigineEvenement: 2, nomOrigineEvenement: 'Site Web' },
    { idOrigineEvenement: 3, nomOrigineEvenement: 'Recommandation' },
    { idOrigineEvenement: 4, nomOrigineEvenement: 'Publicité' },
    { idOrigineEvenement: 5, nomOrigineEvenement: 'Réseaux Sociaux' }
  ];

  // State for managing data
  const [ficheTechniques, setFicheTechniques] = useState([
    {
      idFicheTechniqueVoiture: 1,
      immatriculation: 'AB-123-CD',
      idenergie: 1,
      idTypeVehicule: 1,
      idTypeVente: 1,
      idFicheVente: 1,
      idcompteAffaire: '1',
      idcompteEvenement: '1',
      dateEvenement: '2023-03-15',
      idOrigineEvenement: 1,
      commentaireFacturation: 'Facturé'
    },
    {
      idFicheTechniqueVoiture: 2,
      immatriculation: 'EF-456-GH',
      idenergie: 2,
      idTypeVehicule: 2,
      idTypeVente: 2,
      idFicheVente: 2,
      idcompteAffaire: '2',
      idcompteEvenement: '2',
      dateEvenement: '2023-04-20',
      idOrigineEvenement: 2,
      commentaireFacturation: 'Non facturé'
    }
  ]);

  // State for form visibility
  const [showForm, setShowForm] = useState(false);

  // State for editing
  const [currentFicheTechnique, setCurrentFicheTechnique] = useState(null);

  // Column definitions for the list component
  const columns = [
    { key: 'idFicheTechniqueVoiture', label: 'ID' },
    { key: 'immatriculation', label: 'Immatriculation' },
    { key: 'idenergie', label: 'Énergie', render: (item) => energies.find(e => e.idenergie === item.idenergie)?.nomEnergie || '' },
    { key: 'idTypeVehicule', label: 'Type de Véhicule', render: (item) => typeVehicules.find(tv => tv.idTypeVehicule === item.idTypeVehicule)?.nomTypeVehicule || '' },
    { key: 'idTypeVente', label: 'Type de Vente', render: (item) => typeVentes.find(tv => tv.idTypesVentes === item.idTypeVente)?.nomTypeVente || '' },
    { key: 'idFicheVente', label: 'ID Fiche Vente' },
    { key: 'idcompteAffaire', label: 'Compte Affaire', render: (item) => comptesAffaire.find(ca => ca.idcompteAffaire === item.idcompteAffaire)?.nomCompteAffaire || '' },
    { key: 'idcompteEvenement', label: 'Compte Événement', render: (item) => comptesEvenement.find(ce => ce.idcompteEvenement === item.idcompteEvenement)?.nomCompteEvenement || '' },
    { key: 'dateEvenement', label: 'Date Événement', render: (item) => new Date(item.dateEvenement).toLocaleDateString('fr-FR') },
    { key: 'idOrigineEvenement', label: 'Origine Événement', render: (item) => originesEvenement.find(oe => oe.idOrigineEvenement === item.idOrigineEvenement)?.nomOrigineEvenement || '' },
    { key: 'commentaireFacturation', label: 'Commentaire Facturation' }
  ];

  // Handle adding a new fiche technique
  const handleAdd = () => {
    setCurrentFicheTechnique(null);
    setShowForm(true);
  };

  // Handle editing a fiche technique
  const handleEdit = (ficheTechnique) => {
    setCurrentFicheTechnique(ficheTechnique);
    setShowForm(true);
  };

  // Handle deleting a fiche technique
  const handleDelete = (ficheTechnique) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer la fiche technique n°${ficheTechnique.idFicheTechniqueVoiture} ?`)) {
      setFicheTechniques(ficheTechniques.filter(ft => ft.idFicheTechniqueVoiture !== ficheTechnique.idFicheTechniqueVoiture));
    }
  };

  // Handle form submission
  const handleSubmit = (formData) => {
    if (currentFicheTechnique) {
      // Update existing fiche technique
      setFicheTechniques(
        ficheTechniques.map(ft => 
          ft.idFicheTechniqueVoiture === currentFicheTechnique.idFicheTechniqueVoiture 
            ? { ...formData } 
            : ft
        )
      );
    } else {
      // Add new fiche technique with a generated ID
      const newId = Math.max(0, ...ficheTechniques.map(ft => ft.idFicheTechniqueVoiture)) + 1;
      setFicheTechniques([...ficheTechniques, { ...formData, idFicheTechniqueVoiture: newId }]);
    }
    
    setShowForm(false);
  };

  // Handle canceling the form
  const handleCancel = () => {
    setShowForm(false);
  };

  return (
    <div className="fiche-technique-container">
      {showForm ? (
        <FicheTechniqueForm 
          initialData={currentFicheTechnique || {}} 
          onSubmit={handleSubmit} 
          onCancel={handleCancel}
          energies={energies}
          typeVehicules={typeVehicules}
          typeVentes={typeVentes}
          voitures={voitures}
          comptesAffaire={comptesAffaire}
          comptesEvenement={comptesEvenement}
          originesEvenement={originesEvenement}
        />
      ) : (
        <ListComponent 
          data={ficheTechniques} 
          columns={columns} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
          onAdd={handleAdd}
          title="Liste des Fiches Techniques"
        />
      )}
    </div>
  );
};

export default FicheTechniqueList;
