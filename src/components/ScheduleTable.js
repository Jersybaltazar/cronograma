import React, { useRef, useEffect } from 'react';
import { getColorEstado, STATES } from '../utils/schedulerAlgorithm';
import './ScheduleTable.css';

const ScheduleTable = ({ cronogramas, perforandoPorDia }) => {
  const tableRef = useRef(null);
  
  const totalDias = cronogramas.S1.length;
  
  // Función para determinar si un día tiene error
  const tieneError = (dia) => {
    const count = perforandoPorDia[dia];
    const s3Activo = cronogramas.S3[dia] !== STATES.VACIO;
    
    if (count === 3) return 'tres-perforando';
    if (count === 1 && s3Activo) return 'uno-perforando';
    if (count === 0 && s3Activo) return 'ninguno-perforando';
    return null;
  };
  
  // Scroll horizontal al cargar
  useEffect(() => {
    if (tableRef.current) {
      tableRef.current.scrollLeft = 0;
    }
  }, [cronogramas]);

  // Determinar color del texto según fondo
  const getTextColor = (estado) => {
    if (estado === STATES.VACIO || estado === STATES.INDUCCION) {
      return '#000000';
    }
    return '#ffffff';
  };

  return (
    <div className="schedule-table-container">
      <h2>📊 Cronograma de Supervisores</h2>
      <p className="table-hint">
        Desplázate horizontalmente para ver todos los días →
      </p>
      
      <div className="table-wrapper" ref={tableRef}>
        <table className="schedule-table">
          <thead>
            <tr>
              <th className="fixed-col">Día</th>
              {Array.from({ length: totalDias }, (_, i) => (
                <th key={i} className={tieneError(i) ? 'error-header' : ''}>
                  {i}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Fila S1 */}
            <tr>
              <td className="fixed-col supervisor-label s1">S1</td>
              {cronogramas.S1.map((estado, dia) => (
                <td 
                  key={dia}
                  className={`cell ${tieneError(dia) || ''}`}
                  style={{ 
                    backgroundColor: getColorEstado(estado),
                    color: getTextColor(estado)
                  }}
                  title={`S1 - Día ${dia}: ${estado}`}
                >
                  {estado}
                </td>
              ))}
            </tr>
            
            {/* Fila S2 */}
            <tr>
              <td className="fixed-col supervisor-label s2">S2</td>
              {cronogramas.S2.map((estado, dia) => (
                <td 
                  key={dia}
                  className={`cell ${tieneError(dia) || ''}`}
                  style={{ 
                    backgroundColor: getColorEstado(estado),
                    color: getTextColor(estado)
                  }}
                  title={`S2 - Día ${dia}: ${estado}`}
                >
                  {estado}
                </td>
              ))}
            </tr>
            
            {/* Fila S3 */}
            <tr>
              <td className="fixed-col supervisor-label s3">S3</td>
              {cronogramas.S3.map((estado, dia) => (
                <td 
                  key={dia}
                  className={`cell ${tieneError(dia) || ''}`}
                  style={{ 
                    backgroundColor: getColorEstado(estado),
                    color: getTextColor(estado)
                  }}
                  title={`S3 - Día ${dia}: ${estado}`}
                >
                  {estado}
                </td>
              ))}
            </tr>
            
            {/* Fila de conteo de perforación */}
            <tr className="count-row">
              <td className="fixed-col count-label">#P</td>
              {perforandoPorDia.map((count, dia) => {
                const errorClass = tieneError(dia);
                let bgColor = '#f8fafc';
                
                if (count === 2) bgColor = '#dcfce7'; // Verde claro
                else if (count === 3) bgColor = '#fef2f2'; // Rojo claro
                else if (count === 1 && cronogramas.S3[dia] !== STATES.VACIO) bgColor = '#fef3c7'; // Amarillo
                else if (count === 0 && cronogramas.S3[dia] !== STATES.VACIO) bgColor = '#fef2f2';
                
                return (
                  <td 
                    key={dia}
                    className={`count-cell ${errorClass || ''}`}
                    style={{ backgroundColor: bgColor }}
                  >
                    <span className={count === 2 ? 'count-ok' : count !== 0 ? 'count-error' : ''}>
                      {count}
                    </span>
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
      
      <div className="table-footer">
        <div className="footer-item ok">
          <span className="indicator">●</span>
          Verde = 2 perforando (correcto)
        </div>
        <div className="footer-item warning">
          <span className="indicator">●</span>
          Amarillo = 1 perforando (advertencia)
        </div>
        <div className="footer-item error">
          <span className="indicator">●</span>
          Rojo = 3 o 0 perforando (error)
        </div>
      </div>
    </div>
  );
};

export default ScheduleTable;
