import React from 'react';
import FormComponent from '../../components/common/FormComponent';

const TypeVehiculeForm = ({ initialData, onSubmit, onCancel }) => {
  // Field definitions for the form component
  const fields = [
    {
      name: 'nomTypeVehicule',
      label: 'Type de Véhicule',
      type: 'text',
      required: true,
      placeholder: 'Entrez le type de véhicule'
    }
  ];

  return (
    <div className="type-vehicule-form">
      <h2>{initialData.idTypeVehicule ? 'Modifier' : 'Ajouter'} un Type de Véhicule</h2>
      <FormComponent 
        initialData={initialData}
        fields={fields}
        onSubmit={onSubmit}
        onCancel={onCancel}
        submitLabel={initialData.idTypeVehicule ? 'Mettre à jour' : 'Ajouter'}
      />
    </div>
  );
};

export default TypeVehiculeForm;
