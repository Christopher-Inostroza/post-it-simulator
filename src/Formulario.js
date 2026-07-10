import React, { useState } from 'react';

function Formulario({ notas, setNotas }) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [importante, setImportante] = useState(false);

  const agregarNota = (e) => {
    e.preventDefault();

    if (!descripcion.trim()) {
      alert("El campo Descripción es obligatorio.");
      return;
    }

    const nuevaNota = {
      id: Date.now(),
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      importante: importante
    };

    setNotas([nuevaNota, ...notas]);

    setTitulo('');
    setDescripcion('');
    setImportante(false);
  };

  return (
    <form onSubmit={agregarNota} className="formulario-lineal">
      <input
        type="text"
        className="input-custom input-titulo"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />
      
      <input
        type="text"
        className="input-custom input-desc"
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      <label className="label-importante">
        <input
          type="checkbox"
          checked={importante}
          onChange={(e) => setImportante(e.target.checked)}
          style={{ width: '16px', height: '16px', cursor: 'pointer' }}
        />
        Importante!
      </label>

      <button type="submit" className="btn-agregar">
        AGREGAR
      </button>
    </form>
  );
}

export default Formulario;