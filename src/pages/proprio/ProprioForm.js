import React from 'react';

const ProprioForm = ({ initialData, onSubmit, onCancel, civilites, typeProspects }) => {
  const fields = [
    {
      name: 'idLibelleCivilite',
      label: 'Civilité',
      type: 'select',
      required: true,
      options: civilites.map(civilite => ({
        value: civilite.idLibelleCivilite,
        label: civilite.nomLibelleCivilite
      }))
    },
    {
      name: 'nom',
      label: 'Nom',
      type: 'text',
      required: true,
      placeholder: 'Entrez le nom'
    },
    {
      name: 'prenom',
      label: 'Prénom',
      type: 'text',
      required: true,
      placeholder: 'Entrez le prénom'
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      required: true,
      placeholder: 'Entrez l\'adresse email'
    },
    {
      name: 'NumEtNomVoie',
      label: 'Numéro et nom de voie',
      type: 'text',
      required: true,
      placeholder: 'Entrez le numéro et le nom de la voie'
    },
    {
      name: 'complementAdresse',
      label: 'Complément d\'adresse',
      type: 'text',
      required: false,
      placeholder: 'Entrez le complément d\'adresse'
    },
    {
      name: 'code_postal',
      label: 'Code postal',
      type: 'text',
      required: true,
      placeholder: 'Entrez le code postal'
    },
    {
      name: 'ville',
      label: 'Ville',
      type: 'text',
      required: true,
      placeholder: 'Entrez la ville'
    },
    {
      name: 'telephoneDomicile',
      label: 'Téléphone domicile',
      type: 'tel',
      required: false,
      placeholder: 'Entrez le téléphone domicile'
    },
    {
      name: 'telephonePortable',
      label: 'Téléphone portable',
      type: 'tel',
      required: false,
      placeholder: 'Entrez le téléphone portable'
    },
    {
      name: 'telephoneJob',
      label: 'Téléphone professionnel',
      type: 'tel',
      required: false,
      placeholder: 'Entrez le téléphone professionnel'
    },
    {
      name: 'idTypeProspect',
      label: 'Type de prospect',
      type: 'select',
      required: true,
      options: typeProspects.map(typeProspect => ({
        value: typeProspect.idTypeProspect,
        label: typeProspect.nomTypeProspect
      }))
    }
  ];

  return (
    <div className="proprio-form">
      <h2>{initialData.id ? 'Modifier' : 'Ajouter'} un Propriétaire</h2>
      <form onSubmit={onSubmit}>
        {fields.map(field => (
          <div key={field.name}>
            <label>{field.label}</label>
            {field.type === 'select' ? (
              <select
                name={field.name}
                required={field.required}
                defaultValue={initialData[field.name] || ''}
              >
                {field.options.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type}
                name={field.name}
                required={field.required}
                placeholder={field.placeholder}
                defaultValue={initialData[field.name] || ''}
              />
            )}
          </div>
        ))}
        <button type="submit">{initialData.id ? 'Mettre à jour' : 'Ajouter'}</button>
        <button type="button" onClick={onCancel}>Annuler</button>
      </form>
    </div>
  );
};

export default ProprioForm;
