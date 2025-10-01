import React, { useState } from 'react';
import LibelleCiviliteForm from './LibelleCiviliteForm';

const LibelleCiviliteList = () => {
  const [civilites, setCivilites] = useState([
    { idLibelleCivilite: 1, nomLibelleCivilite: 'Monsieur' },
    { idLibelleCivilite: 2, nomLibelleCivilite: 'Madame' },
    { idLibelleCivilite: 3, nomLibelleCivilite: 'Mademoiselle' }
  ]);
  
  const [showForm, setShowForm] = useState(false);
  const [currentCivilite, setCurrentCivilite] = useState(null);

  const handleAdd = () => {
    setCurrentCivilite(null);
    setShowForm(true);
  };

  const handleEdit = (civilite) => {
    setCurrentCivilite(civilite);
    setShowForm(true);
  };

  const handleDelete = (civilite) => {
    setCivilites(civilites.filter(c => c.idLibelleCivilite !== civilite.idLibelleCivilite));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const newCivilite = {
      idLibelleCivilite: currentCivilite ? currentCivilite.idLibelleCivilite : Math.max(0, ...civilites.map(c => c.idLibelleCivilite)) + 1,
      nomLibelleCivilite: formData.get('nomLibelleCivilite')
    };

    if (currentCivilite) {
      setCivilites(civilites.map(c => c.idLibelleCivilite === currentCivilite.idLibelleCivilite ? newCivilite : c));
    } else {
      setCivilites([...civilites, newCivilite]);
    }

    setShowForm(false);
  };

  const handleCancel = () => {
    setShowForm(false);
  };

  return (
    <div className="libelle-civilite-container">
      {showForm ? (
        <LibelleCiviliteForm 
          initialData={currentCivilite || {}} 
          onSubmit={handleSubmit} 
          onCancel={handleCancel}
        />
      ) : (
        <div>
          <h2>Liste des Civilités</h2>
          <button onClick={handleAdd}>Ajouter</button>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Libellé Civilité</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {civilites.map(civilite => (
                <tr key={civilite.idLibelleCivilite}>
                  <td>{civilite.idLibelleCivilite}</td>
                  <td>{civilite.nomLibelleCivilite}</td>
                  <td>
                    <button onClick={() => handleEdit(civilite)}>Modifier</button>
                    <button onClick={() => handleDelete(civilite)}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LibelleCiviliteList;
