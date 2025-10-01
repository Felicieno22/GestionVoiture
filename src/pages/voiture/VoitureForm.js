import React from 'react';
import FormComponent from '../../components/common/FormComponent';

const VoitureForm = ({ initialData, onSubmit, onCancel, energies, proprios }) => {
  // Field definitions for the form component
  const fields = [
    {
      name: 'immatriculation',
      label: 'Immatriculation',
      type: 'text',
      required: true,
      placeholder: 'Entrez l\'immatriculation (ex: AB-123-CD)'
    },
    {
      name: 'vin',
      label: 'Numéro VIN',
      type: 'text',
      required: true,
      placeholder: 'Entrez le numéro VIN (17 caractères)'
    },
    {
      name: 'marque',
      label: 'Marque',
      type: 'text',
      required: true,
      placeholder: 'Entrez la marque'
    },
    {
      name: 'modele',
      label: 'Modèle',
      type: 'text',
      required: true,
      placeholder: 'Entrez le modèle'
    },
    {
      name: 'versions',
      label: 'Version',
      type: 'text',
      required: true,
      placeholder: 'Entrez la version'
    },
    {
      name: 'dateMiseEnCirculation',
      label: 'Date de mise en circulation',
      type: 'date',
      required: true
    },
    {
      name: 'dateAchatEtLivraison',
      label: 'Date d\'achat et livraison',
      type: 'date',
      required: true
    },
    {
      name: 'kilometrage',
      label: 'Kilométrage',
      type: 'number',
      required: true,
      placeholder: 'Entrez le kilométrage'
    },
    {
      name: 'idenergie',
      label: 'Type d\'énergie',
      type: 'select',
      required: true,
      options: energies.map(energie => ({
        value: energie.idenergie,
        label: energie.nomEnergie
      }))
    },
    {
      name: 'id_proprio',
      label: 'Propriétaire',
      type: 'select',
      required: true,
      options: proprios.map(proprio => ({
        value: proprio.id,
        label: `${proprio.prenom} ${proprio.nom}`
      }))
    }
  ];

  return (
    <div className="voiture-form">
      <h2>{initialData.immatriculation ? 'Modifier' : 'Ajouter'} une Voiture</h2>
      <FormComponent 
        initialData={initialData}
        fields={fields}
        onSubmit={onSubmit}
        onCancel={onCancel}
        submitLabel={initialData.immatriculation ? 'Mettre à jour' : 'Ajouter'}
      />
    </div>
  );
};

export default VoitureForm;
