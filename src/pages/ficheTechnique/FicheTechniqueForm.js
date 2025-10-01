import React from 'react';
import FormComponent from '../../components/common/FormComponent';

const FicheTechniqueForm = ({ initialData, onSubmit, onCancel, energies, typeVehicules, typeVentes, voitures, comptesAffaire, comptesEvenement, originesEvenement }) => {
  // Field definitions for the form component
  const fields = [
    {
      name: 'immatriculation',
      label: 'Immatriculation',
      type: 'select',
      required: true,
      options: voitures.map(voiture => ({
        value: voiture.immatriculation,
        label: `${voiture.marque} ${voiture.modele} (${voiture.immatriculation})`
      }))
    },
    {
      name: 'idenergie',
      label: 'Énergie',
      type: 'select',
      required: true,
      options: energies.map(energie => ({
        value: energie.idenergie,
        label: energie.nomEnergie
      }))
    },
    {
      name: 'idTypeVehicule',
      label: 'Type de Véhicule',
      type: 'select',
      required: true,
      options: typeVehicules.map(typeVehicule => ({
        value: typeVehicule.idTypeVehicule,
        label: typeVehicule.nomTypeVehicule
      }))
    },
    {
      name: 'idTypeVente',
      label: 'Type de Vente',
      type: 'select',
      required: true,
      options: typeVentes.map(typeVente => ({
        value: typeVente.idTypesVentes,
        label: typeVente.nomTypeVente
      }))
    },
    {
      name: 'idFicheVente',
      label: 'ID Fiche Vente',
      type: 'number',
      required: true,
      placeholder: 'Entrez l\'ID de la fiche de vente'
    },
    {
      name: 'idcompteAffaire',
      label: 'Compte Affaire',
      type: 'select',
      required: true,
      options: comptesAffaire.map(compteAffaire => ({
        value: compteAffaire.idcompteAffaire,
        label: compteAffaire.nomCompteAffaire
      }))
    },
    {
      name: 'idcompteEvenement',
      label: 'Compte Événement',
      type: 'select',
      required: true,
      options: comptesEvenement.map(compteEvenement => ({
        value: compteEvenement.idcompteEvenement,
        label: compteEvenement.nomCompteEvenement
      }))
    },
    {
      name: 'dateEvenement',
      label: 'Date Événement',
      type: 'date',
      required: true
    },
    {
      name: 'idOrigineEvenement',
      label: 'Origine Événement',
      type: 'select',
      required: true,
      options: originesEvenement.map(origineEvenement => ({
        value: origineEvenement.idOrigineEvenement,
        label: origineEvenement.nomOrigineEvenement
      }))
    },
    {
      name: 'commentaireFacturation',
      label: 'Commentaire Facturation',
      type: 'text',
      required: false,
      placeholder: 'Entrez un commentaire de facturation'
    }
  ];

  return (
    <div className="fiche-technique-form">
      <h2>{initialData.idFicheTechniqueVoiture ? 'Modifier' : 'Ajouter'} une Fiche Technique</h2>
      <FormComponent 
        initialData={initialData}
        fields={fields}
        onSubmit={onSubmit}
        onCancel={onCancel}
        submitLabel={initialData.idFicheTechniqueVoiture ? 'Mettre à jour' : 'Ajouter'}
      />
    </div>
  );
};

export default FicheTechniqueForm;
