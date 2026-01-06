import React, { useState } from 'react';
import './App.css';
import ScheduleForm from './components/ScheduleForm';
import ScheduleTable from './components/ScheduleTable';
import Legend from './components/Legend';
import ErrorPanel from './components/ErrorPanel';
import Statistics from './components/Statistics';
import { generarCronograma } from './utils/schedulerAlgorithm';

function App() {
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCalcular = (params) => {
    setLoading(true);
    
    // Simular pequeño delay para feedback visual
    setTimeout(() => {
      try {
        const result = generarCronograma(params);
        setResultado(result);
      } catch (error) {
        console.error('Error al generar cronograma:', error);
        alert('Error al generar el cronograma. Por favor, revisa los parámetros.');
      }
      setLoading(false);
    }, 100);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🏗️ Cronograma de Supervisores de Perforación</h1>
        <p className="subtitle">Sistema de planificación de turnos para supervisores mineros</p>
      </header>

      <main className="App-main">
        <div className="config-section">
          <ScheduleForm onCalcular={handleCalcular} loading={loading} />
          <Legend />
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Generando cronograma...</p>
          </div>
        )}

        {resultado && !loading && (
          <div className="results-section">
            <Statistics estadisticas={resultado.estadisticas} />
            
            {resultado.errores.length > 0 && (
              <ErrorPanel errores={resultado.errores} />
            )}
            
            <ScheduleTable 
              cronogramas={resultado.cronogramas}
              perforandoPorDia={resultado.perforandoPorDia}
            />
          </div>
        )}
      </main>

      <footer className="App-footer">
        <p>Prueba Técnica - Algoritmo de Cronograma de Supervisores</p>
        <p>Regla principal: Siempre exactamente 2 supervisores perforando</p>
      </footer>
    </div>
  );
}

export default App;
