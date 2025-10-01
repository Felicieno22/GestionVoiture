import React, { useState } from 'react';
import TypeProspectForm from './TypeProspectForm';

const TypeProspectList = () => {
  const [typeProspects, setTypeProspects] = useState([
    { idTypeProspect: 1, nomTypeProspect: 'Particulier' },
    { idTypeProspect: 2, nomTypeProspect: 'Entreprise' },
    { idTypeProspect: 3, nomTypeProspect: 'Association' }
  ]);
  
  const [showForm, setShowForm] = useState(false);
  const [currentTypeProspect, setCurrentTypeProspect] = useState(null);

  const handleAdd = () => {
    setCurrentTypeProspect(null);
    setShowForm(true);
  };

  const handleEdit = (typeProspect) => {
    setCurrentTypeProspect(typeProspect);
    setShowForm(true);
  };

  const handleDelete = (typeProspect) => {
    setTypeProspects(typeProspects.filter(tp => tp.idTypeProspect !== typeProspect.idTypeProspect));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const newTypeProspect = {
      idTypeProspect: currentTypeProspect ? currentTypeProspect.idTypeProspect : Math.max(0, ...typeProspects.map(tp => tp.idTypeProspect)) + 1,
      nomTypeProspect: formData.get('nomTypeProspect')
    };

    if (currentTypeProspect) {
      setTypeProspects(typeProspects.map(tp => tp.idTypeProspect === currentTypeProspect.idTypeProspect ? newTypeProspect : tp));
    } else {
      setTypeProspects([...typeProspects, newTypeProspect]);
    }

    setShowForm(false);
  };

  const handleCancel = () => {
    setShowForm(false);
  };

  return (
    <div className="type-prospect-container">
      {showForm ? (
        <TypeProspectForm 
          initialData={currentTypeProspect || {}} 
          onSubmit={handleSubmit} 
          onCancel={handleCancel}
        />
      ) : (
        <div>
          <h2>Liste des Types de Prospect</h2>
          <button onClick={handleAdd}>Ajouter</button>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Type de Prospect</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {typeProspects.map(typeProspect => (
                <tr key={typeProspect.idTypeProspect}>
                  <td>{typeProspect.idTypeProspect}</td>
                  <td>{typeProspect.nomTypeProspect}</td>
                  <td>
                    <button onClick={() => handleEdit(typeProspect)}>Modifier</button>
                    <button onClick={() => handleDelete(typeProspect)}>Supprimer</button>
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

export default TypeProspectList;
