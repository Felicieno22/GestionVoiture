import React from 'react';

const EnergieForm = ({ initialData, onSubmit, onCancel }) => {
  const fields = [
    {
      name: 'nomEnergie',
      label: 'Type d\'Énergie',
      type: 'text',
      required: true,
      placeholder: 'Entrez le type d\'énergie'
    }
  ];

  return (
    <div className="energie-form">
      <h2>{initialData.idenergie ? 'Modifier' : 'Ajouter'} un Type d'Énergie</h2>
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
        <button type="submit">{initialData.idenergie ? 'Mettre à jour' : 'Ajouter'}</button>
        <button type="button" onClick={onCancel}>Annuler</button>
      </form>
    </div>
  );
};

export default EnergieForm;
