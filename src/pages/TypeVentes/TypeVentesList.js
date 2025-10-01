import React, { useState } from 'react';
import ListComponent from '../../components/common/ListComponent';
import TypeVentesForm from './TypeVentesForm';

const TypeVentesList = () => {
  // State for managing data
  const [typeVentes, setTypeVentes] = useState([
    { idTypesVentes: 1, nomTypeVente: 'Vente Neuf' },
    { idTypesVentes: 2, nomTypeVente: 'Vente Occasion' },
    { idTypesVentes: 3, nomTypeVente: 'Leasing' },
    { idTypesVentes: 4, nomTypeVente: 'Location Longue Durée' }
  ]);
  
  // State for form visibility
  const [showForm, setShowForm] = useState(false);
  
  // State for editing
  const [currentTypeVente, setCurrentTypeVente] = useState(null);

  // Column definitions for the list component
  const columns = [
    { key: 'idTypesVentes', label: 'ID' },
    { key: 'nomTypeVente', label: 'Type de Vente' }
  ];

  // Handle adding a new type vente
  const handleAdd = () => {
    setCurrentTypeVente(null);
    setShowForm(true);
  };

  // Handle editing a type vente
  const handleEdit = (typeVente) => {
    setCurrentTypeVente(typeVente);
    setShowForm(true);
  };

  // Handle deleting a type vente
  const handleDelete = (typeVente) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer "${typeVente.nomTypeVente}" ?`)) {
      setTypeVentes(typeVentes.filter(tv => tv.idTypesVentes !== typeVente.idTypesVentes));
    }
  };

  // Handle form submission
  const handleSubmit = (formData) => {
    if (currentTypeVente) {
      // Update existing type vente
      setTypeVentes(
        typeVentes.map(tv => 
          tv.idTypesVentes === currentTypeVente.idTypesVentes 
            ? { ...formData } 
            : tv
        )
      );
    } else {
      // Add new type vente with a generated ID
      const newId = Math.max(0, ...typeVentes.map(tv => tv.idTypesVentes)) + 1;
      setTypeVentes([...typeVentes, { ...formData, idTypesVentes: newId }]);
    }
    
    setShowForm(false);
  };

  // Handle canceling the form
  const handleCancel = () => {
    setShowForm(false);
  };

  return (
    <div className="type-ventes-container">
      {showForm ? (
        <TypeVentesForm 
          initialData={currentTypeVente || {}} 
          onSubmit={handleSubmit} 
          onCancel={handleCancel}
        />
      ) : (
        <ListComponent 
          data={typeVentes} 
          columns={columns} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
          onAdd={handleAdd}
          title="Liste des Types de Vente"
        />
      )}
    </div>
  );
};

export default TypeVentesList;
