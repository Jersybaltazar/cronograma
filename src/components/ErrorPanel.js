import React, { useState } from 'react';
import './ErrorPanel.css';

const ErrorPanel = ({ errores }) => {
  const [expanded, setExpanded] = useState(true);
  
  // Agrupar errores por tipo
  const erroresTres = errores.filter(e => e.tipo === 'TRES_PERFORANDO');
  const erroresUno = errores.filter(e => e.tipo === 'UNO_PERFORANDO');
  const erroresNinguno = errores.filter(e => e.tipo === 'NINGUNO_PERFORANDO');
  const erroresPatron = errores.filter(e => e.tipo === 'PATRON_INVALIDO');

  const getIcono = (tipo) => {
    switch (tipo) {
      case 'TRES_PERFORANDO': return '🔴';
      case 'UNO_PERFORANDO': return '🟡';
      case 'NINGUNO_PERFORANDO': return '🔴';
      case 'PATRON_INVALIDO': return '⚠️';
      default: return '❓';
    }
  };

  return (
    <div className="error-panel">
      <div className="error-header" onClick={() => setExpanded(!expanded)}>
        <h3>
          🚨 Se encontraron {errores.length} problema{errores.length !== 1 ? 's' : ''}
        </h3>
        <button className="toggle-btn">
          {expanded ? '▼' : '▶'}
        </button>
      </div>
      
      {expanded && (
        <div className="error-content">
          {erroresTres.length > 0 && (
            <div className="error-group critical">
              <h4>🔴 3 Supervisores Perforando ({erroresTres.length})</h4>
              <div className="error-days">
                Días: {erroresTres.map(e => e.dia).join(', ')}
              </div>
            </div>
          )}
          
          {erroresNinguno.length > 0 && (
            <div className="error-group critical">
              <h4>🔴 Ningún Supervisor Perforando ({erroresNinguno.length})</h4>
              <div className="error-days">
                Días: {erroresNinguno.map(e => e.dia).join(', ')}
              </div>
            </div>
          )}
          
          {erroresUno.length > 0 && (
            <div className="error-group warning">
              <h4>🟡 Solo 1 Supervisor Perforando ({erroresUno.length})</h4>
              <div className="error-days">
                Días: {erroresUno.map(e => e.dia).join(', ')}
              </div>
            </div>
          )}
          
          {erroresPatron.length > 0 && (
            <div className="error-group pattern">
              <h4>⚠️ Patrones Inválidos ({erroresPatron.length})</h4>
              <ul className="error-list">
                {erroresPatron.slice(0, 10).map((error, idx) => (
                  <li key={idx}>
                    {getIcono(error.tipo)} {error.mensaje}
                  </li>
                ))}
                {erroresPatron.length > 10 && (
                  <li className="more">... y {erroresPatron.length - 10} más</li>
                )}
              </ul>
            </div>
          )}
          
          <div className="error-note">
            <strong>Nota:</strong> El algoritmo intenta optimizar el cronograma, pero algunas 
            configuraciones de régimen pueden generar conflictos inevitables. Revisa los 
            parámetros de entrada si hay muchos errores.
          </div>
        </div>
      )}
    </div>
  );
};

export default ErrorPanel;
