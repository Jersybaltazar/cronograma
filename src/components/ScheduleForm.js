import React, { useState } from 'react';
import './ScheduleForm.css';

const ScheduleForm = ({ onCalcular, loading }) => {
  const [diasTrabajo, setDiasTrabajo] = useState(14);
  const [diasDescanso, setDiasDescanso] = useState(7);
  const [diasInduccion, setDiasInduccion] = useState(5);
  const [diasPerforacionTotal, setDiasPerforacionTotal] = useState(90);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validaciones básicas
    if (diasTrabajo < 5 || diasTrabajo > 30) {
      alert('Los días de trabajo deben estar entre 5 y 30');
      return;
    }
    
    if (diasDescanso < 3 || diasDescanso > 15) {
      alert('Los días de descanso deben estar entre 3 y 15');
      return;
    }
    
    if (diasInduccion < 1 || diasInduccion > 5) {
      alert('Los días de inducción deben estar entre 1 y 5');
      return;
    }
    
    if (diasInduccion >= diasTrabajo - 2) {
      alert('Los días de inducción deben ser menores que los días de trabajo - 2');
      return;
    }
    
    if (diasPerforacionTotal < 10 || diasPerforacionTotal > 1000) {
      alert('El total de días de perforación debe estar entre 10 y 1000');
      return;
    }

    onCalcular({
      diasTrabajo: parseInt(diasTrabajo),
      diasDescanso: parseInt(diasDescanso),
      diasInduccion: parseInt(diasInduccion),
      diasPerforacionTotal: parseInt(diasPerforacionTotal)
    });
  };

  // Casos de prueba predefinidos
  const casosPrueba = [
    { nombre: 'Caso 1: 14x7, 5 días ind., 90 días perf.', diasTrabajo: 14, diasDescanso: 7, diasInduccion: 5, diasPerforacionTotal: 90 },
    { nombre: 'Caso 2: 21x7, 3 días ind., 90 días perf.', diasTrabajo: 21, diasDescanso: 7, diasInduccion: 3, diasPerforacionTotal: 90 },
    { nombre: 'Caso 3: 10x5, 2 días ind., 90 días perf.', diasTrabajo: 10, diasDescanso: 5, diasInduccion: 2, diasPerforacionTotal: 90 },
    { nombre: 'Caso 4: 14x6, 4 días ind., 95 días perf.', diasTrabajo: 14, diasDescanso: 6, diasInduccion: 4, diasPerforacionTotal: 95 },
  ];

  const aplicarCaso = (caso) => {
    setDiasTrabajo(caso.diasTrabajo);
    setDiasDescanso(caso.diasDescanso);
    setDiasInduccion(caso.diasInduccion);
    setDiasPerforacionTotal(caso.diasPerforacionTotal);
  };

  return (
    <div className="schedule-form-container">
      <h2>⚙️ Configuración del Régimen</h2>
      
      <div className="casos-prueba">
        <h3>Casos de Prueba Rápidos:</h3>
        <div className="casos-buttons">
          {casosPrueba.map((caso, index) => (
            <button 
              key={index}
              type="button"
              className="caso-btn"
              onClick={() => aplicarCaso(caso)}
            >
              {caso.nombre}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="schedule-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="diasTrabajo">
              📅 Días de Trabajo (N)
              <span className="hint">Régimen NxM</span>
            </label>
            <input
              type="number"
              id="diasTrabajo"
              value={diasTrabajo}
              onChange={(e) => setDiasTrabajo(e.target.value)}
              min="5"
              max="30"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="diasDescanso">
              🏠 Días de Descanso (M)
              <span className="hint">Incluye viajes</span>
            </label>
            <input
              type="number"
              id="diasDescanso"
              value={diasDescanso}
              onChange={(e) => setDiasDescanso(e.target.value)}
              min="3"
              max="15"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="diasInduccion">
              📚 Días de Inducción
              <span className="hint">Capacitación inicial</span>
            </label>
            <input
              type="number"
              id="diasInduccion"
              value={diasInduccion}
              onChange={(e) => setDiasInduccion(e.target.value)}
              min="1"
              max="5"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="diasPerforacionTotal">
              🎯 Total Días Perforación
              <span className="hint">Objetivo del proyecto</span>
            </label>
            <input
              type="number"
              id="diasPerforacionTotal"
              value={diasPerforacionTotal}
              onChange={(e) => setDiasPerforacionTotal(e.target.value)}
              min="10"
              max="1000"
              required
            />
          </div>
        </div>

        <div className="form-info">
          <div className="info-item">
            <strong>Régimen:</strong> {diasTrabajo}x{diasDescanso}
          </div>
          <div className="info-item">
            <strong>Días descanso real:</strong> {diasDescanso - 2} días
          </div>
          <div className="info-item">
            <strong>Días perf. primer ciclo:</strong> {diasTrabajo - 1 - diasInduccion} días
          </div>
        </div>

        <button 
          type="submit" 
          className="submit-btn"
          disabled={loading}
        >
          {loading ? '⏳ Calculando...' : '🚀 Calcular Cronograma'}
        </button>
      </form>
    </div>
  );
};

export default ScheduleForm;
