import React from 'react';

const LibelleCiviliteForm = ({ initialData, onSubmit, onCancel }) => {
  const fields = [
    {
      name: 'nomLibelleCivilite',
      label: 'Libellé Civilité',
      type: 'text',
      required: true,
      placeholder: 'Entrez le libellé de civilité'
    }
  ];

  return (
    <div className="libelle-civilite-form">
      <h2>{initialData.idLibelleCivilite ? 'Modifier' : 'Ajouter'} une Civilité</h2>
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
        <button type="submit">{initialData.idLibelleCivilite ? 'Mettre à jour' : 'Ajouter'}</button>
        <button type="button" onClick={onCancel}>Annuler</button>
      </form>
    </div>
  );
};

export default LibelleCiviliteForm;
