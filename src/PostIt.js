import React from 'react';

function PostIt({ notas, setNotas }) {
  
  const eliminarNota = (id) => {
    const filtradas = notas.filter(nota => nota.id !== id);
    setNotas(filtradas);
  };

  return (
    <div className="pizarra">
      {notas.map(nota => {
        // Colores exigidos en la Guía de Estilos del PDF
        const colorFondo = nota.importante ? '#EC7063' : '#FFFFCC';

        return (
          <div 
            key={nota.id} 
            className="post-it-card" 
            style={{ backgroundColor: colorFondo }}
          >
            {/* Botón X para eliminar en la esquina */}
            <button className="btn-cerrar" onClick={() => eliminarNota(nota.id)}>x</button>
            
            {/* Título arriba en Rubik (si existe) y Descripción abajo en Reenie Beanie */}
            <h3 className="post-it-titulo">{nota.titulo || '\u00A0'}</h3>
            <p className="post-it-descripcion">{nota.descripcion}</p>
          </div>
        );
      })}
    </div>
  );
}

export default PostIt;