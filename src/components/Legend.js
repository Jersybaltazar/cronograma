import React from 'react';
import { STATES, getColorEstado, getNombreEstado } from '../utils/schedulerAlgorithm';
import './Legend.css';

const Legend = () => {
  const estados = [
    STATES.SUBIDA,
    STATES.INDUCCION,
    STATES.PERFORACION,
    STATES.BAJADA,
    STATES.DESCANSO,
    STATES.VACIO
  ];

  const getTextColor = (estado) => {
    if (estado === STATES.VACIO || estado === STATES.INDUCCION) {
      return '#000000';
    }
    return '#ffffff';
  };

  return (
    <div className="legend-container">
      <h3>📋 Leyenda de Estados</h3>
      <div className="legend-items">
        {estados.map((estado) => (
          <div key={estado} className="legend-item">
            <div 
              className="legend-color"
              style={{ 
                backgroundColor: getColorEstado(estado),
                color: getTextColor(estado),
                border: estado === STATES.VACIO ? '1px solid #e5e7eb' : 'none'
              }}
            >
              {estado}
            </div>
            <span className="legend-name">{getNombreEstado(estado)}</span>
          </div>
        ))}
      </div>
      
      <div className="legend-rules">
        <h4>⚠️ Reglas Fundamentales:</h4>
        <ul>
          <li>✅ Siempre <strong>exactamente 2</strong> supervisores perforando</li>
          <li>❌ Nunca 3 supervisores perforando al mismo tiempo</li>
          <li>❌ Nunca 1 solo supervisor perforando (después de que S3 entre)</li>
          <li>🔒 S1 siempre cumple el régimen completo sin modificaciones</li>
        </ul>
      </div>
    </div>
  );
};

export default Legend;
