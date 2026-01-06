import React from 'react';
import './Statistics.css';

const Statistics = ({ estadisticas }) => {
  const {
    totalDias,
    diasPerforacionCompletados,
    diasPerforacionRequeridos,
    diaEntradaS3,
    diaPrimeraBajadaS1
  } = estadisticas;

  const porcentajeCompletado = Math.min(
    (diasPerforacionCompletados / diasPerforacionRequeridos) * 100,
    100
  ).toFixed(1);

  return (
    <div className="statistics-container">
      <h2>📈 Estadísticas del Cronograma</h2>
      
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">📅</div>
          <div className="stat-content">
            <div className="stat-value">{totalDias}</div>
            <div className="stat-label">Días totales</div>
          </div>
        </div>
        
        <div className="stat-card success">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-value">
              {diasPerforacionCompletados}/{diasPerforacionRequeridos}
            </div>
            <div className="stat-label">Días perforación</div>
          </div>
        </div>
        
        <div className="stat-card info">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <div className="stat-value">{porcentajeCompletado}%</div>
            <div className="stat-label">Completado</div>
          </div>
        </div>
        
        <div className="stat-card warning">
          <div className="stat-icon">📍</div>
          <div className="stat-content">
            <div className="stat-value">Día {diaEntradaS3}</div>
            <div className="stat-label">Entrada S3</div>
          </div>
        </div>
        
        <div className="stat-card danger">
          <div className="stat-icon">⬇️</div>
          <div className="stat-content">
            <div className="stat-value">Día {diaPrimeraBajadaS1}</div>
            <div className="stat-label">Primera bajada S1</div>
          </div>
        </div>
      </div>
      
      <div className="progress-section">
        <div className="progress-header">
          <span>Progreso de Perforación</span>
          <span>{diasPerforacionCompletados} de {diasPerforacionRequeridos} días</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${porcentajeCompletado}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
