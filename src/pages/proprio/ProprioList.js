import React, { useState } from 'react';
import ListComponent from '../../components/common/ListComponent';
import ProprioForm from './ProprioForm';

const ProprioList = () => {
  // Sample data for civilites and type prospects (would come from API in real app)
  const civilites = [
    { idLibelleCivilite: 1, nomLibelleCivilite: 'Monsieur' },
    { idLibelleCivilite: 2, nomLibelleCivilite: 'Madame' },
    { idLibelleCivilite: 3, nomLibelleCivilite: 'Mademoiselle' }
  ];

  const typeProspects = [
    { idTypeProspect: 1, nomTypeProspect: 'Particulier' },
    { idTypeProspect: 2, nomTypeProspect: 'Entreprise' },
    { idTypeProspect: 3, nomTypeProspect: 'Association' }
  ];

  // State for managing data
  const [proprios, setProprios] = useState([
    { 
      id: 1, 
      nom: 'Dupont', 
      prenom: 'Jean', 
      email: 'jean.dupont@example.com',
      NumEtNomVoie: '15 rue des Lilas',
      complementAdresse: 'Apt 4B',
      telephoneDomicile: '0123456789',
      telephonePortable: '0612345678',
      telephoneJob: '0145678901',
      code_postal: '75001',
      ville: 'Paris',
      idLibelleCivilite: 1,
      idTypeProspect: 1
    },
    { 
      id: 2, 
      nom: 'Martin', 
      prenom: 'Sophie', 
      email: 'sophie.martin@example.com',
      NumEtNomVoie: '27 avenue Victor Hugo',
      complementAdresse: '',
      telephoneDomicile: '0123456790',
      telephonePortable: '0612345679',
      telephoneJob: '',
      code_postal: '69002',
      ville: 'Lyon',
      idLibelleCivilite: 2,
      idTypeProspect: 1
    }
  ]);
  
  // State for form visibility
  const [showForm, setShowForm] = useState(false);
  
  // State for editing
  const [currentProprio, setCurrentProprio] = useState(null);

  // Column definitions for the list component
  const columns = [
    { key: 'id', label: 'ID' },
    { 
      key: 'idLibelleCivilite', 
      label: 'Civilité',
      render: (item) => {
        const civilite = civilites.find(c => c.idLibelleCivilite === item.idLibelleCivilite);
        return civilite ? civilite.nomLibelleCivilite : '';
      }
    },
    { key: 'nom', label: 'Nom' },
    { key: 'prenom', label: 'Prénom' },
    { key: 'email', label: 'Email' },
    { key: 'telephonePortable', label: 'Téléphone' },
    { key: 'ville', label: 'Ville' },
    { 
      key: 'idTypeProspect', 
      label: 'Type',
      render: (item) => {
        const typeProspect = typeProspects.find(tp => tp.idTypeProspect === item.idTypeProspect);
        return typeProspect ? typeProspect.nomTypeProspect : '';
      }
    }
  ];

  // Handle adding a new proprio
  const handleAdd = () => {
    setCurrentProprio(null);
    setShowForm(true);
  };

  // Handle editing a proprio
  const handleEdit = (proprio) => {
    setCurrentProprio(proprio);
    setShowForm(true);
  };

  // Handle deleting a proprio
  const handleDelete = (proprio) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer "${proprio.prenom} ${proprio.nom}" ?`)) {
      setProprios(proprios.filter(p => p.id !== proprio.id));
    }
  };

  // Handle form submission
  const handleSubmit = (formData) => {
    if (currentProprio) {
      // Update existing proprio
      setProprios(
        proprios.map(p => 
          p.id === currentProprio.id 
            ? { ...formData } 
            : p
        )
      );
    } else {
      // Add new proprio with a generated ID
      const newId = Math.max(0, ...proprios.map(p => p.id)) + 1;
      setProprios([...proprios, { ...formData, id: newId }]);
    }
    
    setShowForm(false);
  };

  // Handle canceling the form
  const handleCancel = () => {
    setShowForm(false);
  };

  return (
    <div className="proprio-container">
      {showForm ? (
        <ProprioForm 
          initialData={currentProprio || {}} 
          onSubmit={handleSubmit} 
          onCancel={handleCancel}
          civilites={civilites}
          typeProspects={typeProspects}
        />
      ) : (
        <ListComponent 
          data={proprios} 
          columns={columns} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
          onAdd={handleAdd}
          title="Liste des Propriétaires"
        />
      )}
    </div>
  );
};

export default ProprioList;
