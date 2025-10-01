import React from 'react';
import FormComponent from '../../components/common/FormComponent';

const TypeVentesForm = ({ initialData, onSubmit, onCancel }) => {
  // Field definitions for the form component
  const fields = [
    {
      name: 'nomTypeVente',
      label: 'Type de Vente',
      type: 'text',
      required: true,
      placeholder: 'Entrez le type de vente'
    }
  ];

  return (
    <div className="type-ventes-form">
      <h2>{initialData.idTypesVentes ? 'Modifier' : 'Ajouter'} un Type de Vente</h2>
      <FormComponent 
        initialData={initialData}
        fields={fields}
        onSubmit={onSubmit}
        onCancel={onCancel}
        submitLabel={initialData.idTypesVentes ? 'Mettre à jour' : 'Ajouter'}
      />
    </div>
  );
};

export default TypeVentesForm;
