import React from 'react';

const TypeProspectForm = ({ initialData, onSubmit, onCancel }) => {
  const fields = [
    {
      name: 'nomTypeProspect',
      label: 'Type de Prospect',
      type: 'text',
      required: true,
      placeholder: 'Entrez le type de prospect'
    }
  ];

  return (
    <div className="type-prospect-form">
      <h2>{initialData.idTypeProspect ? 'Modifier' : 'Ajouter'} un Type de Prospect</h2>
      <form onSubmit={onSubmit}>
        {fields.map(field => (
          <div key={field.name}>
            <label>{field.label}</label>
            <input
              type={field.type}
              name={field.name}
              required={field.required}
              placeholder={field.placeholder}
              defaultValue={initialData[field.name] || ''}
            />
          </div>
        ))}
        <button type="submit">{initialData.idTypeProspect ? 'Mettre à jour' : 'Ajouter'}</button>
        <button type="button" onClick={onCancel}>Annuler</button>
      </form>
    </div>
  );
};

export default TypeProspectForm;
