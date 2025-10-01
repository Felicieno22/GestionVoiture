import React, { useState } from 'react';
import EnergieForm from './EnergieForm';

const EnergieList = () => {
  const [energies, setEnergies] = useState([
    { idenergie: 1, nomEnergie: 'Essence' },
    { idenergie: 2, nomEnergie: 'Diesel' },
    { idenergie: 3, nomEnergie: 'Électrique' },
    { idenergie: 4, nomEnergie: 'Hybride' },
    { idenergie: 5, nomEnergie: 'GPL' }
  ]);
  
  const [showForm, setShowForm] = useState(false);
  const [currentEnergie, setCurrentEnergie] = useState(null);

  const handleAdd = () => {
    setCurrentEnergie(null);
    setShowForm(true);
  };

  const handleEdit = (energie) => {
    setCurrentEnergie(energie);
    setShowForm(true);
  };

  const handleDelete = (energie) => {
    setEnergies(energies.filter(e => e.idenergie !== energie.idenergie));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const newEnergie = {
      idenergie: currentEnergie ? currentEnergie.idenergie : Math.max(0, ...energies.map(e => e.idenergie)) + 1,
      nomEnergie: formData.get('nomEnergie')
    };

    if (currentEnergie) {
      setEnergies(energies.map(e => e.idenergie === currentEnergie.idenergie ? newEnergie : e));
    } else {
      setEnergies([...energies, newEnergie]);
    }

    setShowForm(false);
  };

  const handleCancel = () => {
    setShowForm(false);
  };

  return (
    <div className="energie-container">
      {showForm ? (
        <EnergieForm 
          initialData={currentEnergie || {}} 
          onSubmit={handleSubmit} 
          onCancel={handleCancel}
        />
      ) : (
        <div>
          <h2>Liste des Types d'Énergie</h2>
          <button onClick={handleAdd}>Ajouter</button>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Type d'Énergie</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {energies.map(energie => (
                <tr key={energie.idenergie}>
                  <td>{energie.idenergie}</td>
                  <td>{energie.nomEnergie}</td>
                  <td>
                    <button onClick={() => handleEdit(energie)}>Modifier</button>
                    <button onClick={() => handleDelete(energie)}>Supprimer</button>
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

export default EnergieList;
