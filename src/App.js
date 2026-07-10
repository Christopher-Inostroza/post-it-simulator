import React, { useState, useEffect } from 'react';
import './App.css';
import Formulario from './Formulario';
import PostIt from './PostIt';

function App() {
  // Carga inicial del Almacenamiento Local (Evita perder datos al recargar)
  const [notas, setNotas] = useState(() => {
    const guardadas = localStorage.getItem('postits_evaluacion4');
    return guardadas ? JSON.parse(guardadas) : [];
  });

  // Guarda automáticamente en localStorage al agregar o eliminar
  useEffect(() => {
    localStorage.setItem('postits_evaluacion4', JSON.stringify(notas));
  }, [notas]);

  return (
    <div className="App">
      <h1 className="titulo-simulador">Post It Simulator!</h1>
      
      {/* Se pasan los estados directamente respetando el diseño original */}
      <Formulario notas={notas} setNotas={setNotas} />
      <PostIt notas={notas} setNotas={setNotas} />
    </div>
  );
}

export default App;