import React, { useState } from 'react';
import ListComponent from '../../components/common/ListComponent';
import VoitureForm from './VoitureForm';

const VoitureList = () => {
  // Sample data for energies and proprios (would come from API in real app)
  const energies = [
    { idenergie: 1, nomEnergie: 'Essence' },
    { idenergie: 2, nomEnergie: 'Diesel' },
    { idenergie: 3, nomEnergie: 'Électrique' },
    { idenergie: 4, nomEnergie: 'Hybride' },
    { idenergie: 5, nomEnergie: 'GPL' }
  ];

  const proprios = [
    { 
      id: 1, 
      nom: 'Dupont', 
      prenom: 'Jean'
    },
    { 
      id: 2, 
      nom: 'Martin', 
      prenom: 'Sophie'
    }
  ];

  // State for managing data
  const [voitures, setVoitures] = useState([
    { 
      immatriculation: 'AB-123-CD', 
      vin: 'VF1234567890ABCDE',
      marque: 'Renault',
      modele: 'Clio',
      versions: 'Intens',
      dateMiseEnCirculation: '2020-01-15',
      dateAchatEtLivraison: '2020-01-10',
      kilometrage: 45000,
      idenergie: 1,
      id_proprio: 1
    },
    { 
      immatriculation: 'EF-456-GH', 
      vin: 'VF9876543210ZYXWV',
      marque: 'Peugeot',
      modele: '308',
      versions: 'GT Line',
      dateMiseEnCirculation: '2019-05-20',
      dateAchatEtLivraison: '2019-05-15',
      kilometrage: 62000,
      idenergie: 2,
      id_proprio: 2
    }
  ]);
  
  // State for form visibility
  const [showForm, setShowForm] = useState(false);
  
  // State for editing
  const [currentVoiture, setCurrentVoiture] = useState(null);

  // Column definitions for the list component
  const columns = [
    { key: 'immatriculation', label: 'Immatriculation' },
    { key: 'vin', label: 'Numéro VIN' },
    { key: 'marque', label: 'Marque' },
    { key: 'modele', label: 'Modèle' },
    { key: 'versions', label: 'Version' },
    { 
      key: 'dateMiseEnCirculation', 
      label: 'Mise en Circulation',
      render: (item) => new Date(item.dateMiseEnCirculation).toLocaleDateString('fr-FR')
    },
    { 
      key: 'dateAchatEtLivraison', 
      label: 'Achat et Livraison',
      render: (item) => new Date(item.dateAchatEtLivraison).toLocaleDateString('fr-FR')
    },
    { key: 'kilometrage', label: 'Kilométrage' },
    { 
      key: 'idenergie', 
      label: 'Énergie',
      render: (item) => {
        const energie = energies.find(e => e.idenergie === item.idenergie);
        return energie ? energie.nomEnergie : '';
      }
    },
    { 
      key: 'id_proprio', 
      label: 'Propriétaire',
      render: (item) => {
        const proprio = proprios.find(p => p.id === item.id_proprio);
        return proprio ? `${proprio.prenom} ${proprio.nom}` : '';
      }
    }
  ];

  // Handle adding a new voiture
  const handleAdd = () => {
    setCurrentVoiture(null);
    setShowForm(true);
  };

  // Handle editing a voiture
  const handleEdit = (voiture) => {
    setCurrentVoiture(voiture);
    setShowForm(true);
  };

  // Handle deleting a voiture
  const handleDelete = (voiture) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer la voiture "${voiture.marque} ${voiture.modele}" (${voiture.immatriculation}) ?`)) {
      setVoitures(voitures.filter(v => v.immatriculation !== voiture.immatriculation));
    }
  };

  // Handle form submission
  const handleSubmit = (formData) => {
    if (currentVoiture) {
      // Update existing voiture
      setVoitures(
        voitures.map(v => 
          v.immatriculation === currentVoiture.immatriculation 
            ? { ...formData } 
            : v
        )
      );
    } else {
      // Add new voiture
      setVoitures([...voitures, { ...formData }]);
    }
    
    setShowForm(false);
  };

  // Handle canceling the form
  const handleCancel = () => {
    setShowForm(false);
  };

  return (
    <div className="voiture-container">
      {showForm ? (
        <VoitureForm 
          initialData={currentVoiture || {}} 
          onSubmit={handleSubmit} 
          onCancel={handleCancel}
          energies={energies}
          proprios={proprios}
        />
      ) : (
        <ListComponent 
          data={voitures} 
          columns={columns} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
          onAdd={handleAdd}
          title="Liste des Voitures"
        />
      )}
    </div>
  );
};

export default VoitureList;
