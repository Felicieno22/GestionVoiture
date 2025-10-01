import React, { useState } from 'react';
import ListComponent from '../../components/common/ListComponent';
import TypeVehiculeForm from './TypeVehiculeForm';

const TypeVehiculeList = () => {
  // State for managing data
  const [typeVehicules, setTypeVehicules] = useState([
    { idTypeVehicule: 1, nomTypeVehicule: 'Berline' },
    { idTypeVehicule: 2, nomTypeVehicule: 'SUV' },
    { idTypeVehicule: 3, nomTypeVehicule: 'Break' },
    { idTypeVehicule: 4, nomTypeVehicule: 'Coupé' },
    { idTypeVehicule: 5, nomTypeVehicule: 'Cabriolet' }
  ]);
  
  // State for form visibility
  const [showForm, setShowForm] = useState(false);
  
  // State for editing
  const [currentTypeVehicule, setCurrentTypeVehicule] = useState(null);

  // Column definitions for the list component
  const columns = [
    { key: 'idTypeVehicule', label: 'ID' },
    { key: 'nomTypeVehicule', label: 'Type de Véhicule' }
  ];

  // Handle adding a new type vehicule
  const handleAdd = () => {
    setCurrentTypeVehicule(null);
    setShowForm(true);
  };

  // Handle editing a type vehicule
  const handleEdit = (typeVehicule) => {
    setCurrentTypeVehicule(typeVehicule);
    setShowForm(true);
  };

  // Handle deleting a type vehicule
  const handleDelete = (typeVehicule) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer "${typeVehicule.nomTypeVehicule}" ?`)) {
      setTypeVehicules(typeVehicules.filter(tv => tv.idTypeVehicule !== typeVehicule.idTypeVehicule));
    }
  };

  // Handle form submission
  const handleSubmit = (formData) => {
    if (currentTypeVehicule) {
      // Update existing type vehicule
      setTypeVehicules(
        typeVehicules.map(tv => 
          tv.idTypeVehicule === currentTypeVehicule.idTypeVehicule 
            ? { ...formData } 
            : tv
        )
      );
    } else {
      // Add new type vehicule with a generated ID
      const newId = Math.max(0, ...typeVehicules.map(tv => tv.idTypeVehicule)) + 1;
      setTypeVehicules([...typeVehicules, { ...formData, idTypeVehicule: newId }]);
    }
    
    setShowForm(false);
  };

  // Handle canceling the form
  const handleCancel = () => {
    setShowForm(false);
  };

  return (
    <div className="type-vehicule-container">
      {showForm ? (
        <TypeVehiculeForm 
          initialData={currentTypeVehicule || {}} 
          onSubmit={handleSubmit} 
          onCancel={handleCancel}
        />
      ) : (
        <ListComponent 
          data={typeVehicules} 
          columns={columns} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
          onAdd={handleAdd}
          title="Liste des Types de Véhicule"
        />
      )}
    </div>
  );
};

export default TypeVehiculeList;
