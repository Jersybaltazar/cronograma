import React, { useState, useCallback } from 'react';
import { generarCronograma, getColorEstado, getNombreEstado, STATES } from './utils/schedulerAlgorithm';
import { cn } from './lib/utils';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Label } from './components/ui/Label';
import { Alert, AlertTitle, AlertDescription, AlertCircle, AlertTriangle, CheckCircle2 } from './components/ui/Alert';
import { Badge } from './components/ui/Badge';
import { Calendar, Users, Clock, HardHat, ChevronDown, ChevronUp, Play, RotateCcw } from 'lucide-react';
import './App.css';

// Casos de prueba predefinidos
const CASOS_PRUEBA = [
  { nombre: "Caso 1", diasTrabajo: 14, diasDescanso: 7, diasInduccion: 5, diasPerforacion: 90 },
  { nombre: "Caso 2", diasTrabajo: 21, diasDescanso: 7, diasInduccion: 3, diasPerforacion: 90 },
  { nombre: "Caso 3", diasTrabajo: 10, diasDescanso: 5, diasInduccion: 2, diasPerforacion: 90 },
  { nombre: "Caso 4", diasTrabajo: 14, diasDescanso: 6, diasInduccion: 4, diasPerforacion: 95 },
];

function App() {
  const [formData, setFormData] = useState({
    diasTrabajo: 14,
    diasDescanso: 7,
    diasInduccion: 5,
    diasPerforacion: 90
  });
  
  const [resultado, setResultado] = useState(null);
  const [erroresExpandidos, setErroresExpandidos] = useState(true);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseInt(value) || 0
    }));
  };

  const handleGenerar = useCallback(() => {
    const result = generarCronograma({
      diasTrabajo: formData.diasTrabajo,
      diasDescanso: formData.diasDescanso,
      diasInduccion: formData.diasInduccion,
      diasPerforacionTotal: formData.diasPerforacion
    });
    setResultado(result);
  }, [formData]);

  const handleCasoPrueba = (caso) => {
    setFormData({
      diasTrabajo: caso.diasTrabajo,
      diasDescanso: caso.diasDescanso,
      diasInduccion: caso.diasInduccion,
      diasPerforacion: caso.diasPerforacion
    });
  };

  const handleReset = () => {
    setFormData({
      diasTrabajo: 14,
      diasDescanso: 7,
      diasInduccion: 5,
      diasPerforacion: 90
    });
    setResultado(null);
  };

  // Agrupar errores por tipo
  const agruparErrores = (errores) => {
    const grupos = {};
    errores.forEach(error => {
      if (!grupos[error.tipo]) {
        grupos[error.tipo] = [];
      }
      grupos[error.tipo].push(error.dia);
    });
    return grupos;
  };

  const getTipoErrorInfo = (tipo) => {
    switch (tipo) {
      case 'TRES_PERFORANDO':
        return { label: '3 Supervisores Perforando', variant: 'destructive', icon: AlertCircle };
      case 'UNO_PERFORANDO':
        return { label: 'Solo 1 Supervisor Perforando', variant: 'warning', icon: AlertTriangle };
      case 'NINGUNO_PERFORANDO':
        return { label: 'Ningún Supervisor Perforando', variant: 'destructive', icon: AlertCircle };
      case 'PATRON_INVALIDO':
        return { label: 'Patrón Inválido', variant: 'destructive', icon: AlertCircle };
      default:
        return { label: tipo, variant: 'default', icon: AlertCircle };
    }
  };

  // Calcular estadísticas del régimen
  // REGIMEN VARIABLE (NxM):
  // N = Días de trabajo (subida + inducción si aplica + perforación)
  // M = Días libres (bajada + descanso)
  // Días de descanso REAL = M - 2 (restando subida y bajada)
  const calcularEstadisticasRegimen = () => {
    const { diasTrabajo, diasDescanso, diasInduccion } = formData;
    const diasDescansoReal = diasDescanso - 1; // M - 1 día de bajada (la subida cuenta en N)
    const cicloTotal = diasTrabajo + diasDescanso;
    
    // En el régimen NxM:
    // N incluye: 1 Subida + Inducción(primer ciclo) + Perforación + parte proporcional
    // M incluye: 1 Bajada + días de Descanso
    
    return {
      cicloTotal,
      diasDescansoReal,
      diasPerforacionPorCiclo: diasTrabajo - 1 - diasInduccion, // Primer ciclo: N - 1(subida) - inducción
      diasPerforacionCicloNormal: diasTrabajo - 1 // Ciclos siguientes: N - 1(subida)
    };
  };

  const estadisticasRegimen = calcularEstadisticasRegimen();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 flex items-center justify-center gap-3">
          
            Cronograma de Supervisores
          </h1>
          <p className="text-slate-600">Sistema de planificación para operaciones de perforación minera</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Panel de Configuración */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Configuración
              </CardTitle>
              <CardDescription>
                Régimen {formData.diasTrabajo}x{formData.diasDescanso}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Inputs */}
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label htmlFor="diasTrabajo">Días de Trabajo (N)</Label>
                  <Input
                    id="diasTrabajo"
                    name="diasTrabajo"
                    type="number"
                    min="1"
                    value={formData.diasTrabajo}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="space-y-1.5">
                  <Label htmlFor="diasDescanso">Días de Descanso (M)</Label>
                  <Input
                    id="diasDescanso"
                    name="diasDescanso"
                    type="number"
                    min="1"
                    value={formData.diasDescanso}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="space-y-1.5">
                  <Label htmlFor="diasInduccion">Días de Inducción</Label>
                  <Input
                    id="diasInduccion"
                    name="diasInduccion"
                    type="number"
                    min="1"
                    max="5"
                    value={formData.diasInduccion}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="space-y-1.5">
                  <Label htmlFor="diasPerforacion">Días de Perforación</Label>
                  <Input
                    id="diasPerforacion"
                    name="diasPerforacion"
                    type="number"
                    min="1"
                    value={formData.diasPerforacion}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Info del régimen */}
              <div className="rounded-lg bg-slate-50 p-3 space-y-1 text-sm">
                <p className="font-medium text-slate-700">Régimen NxM:</p>
                <p className="text-slate-600">• Ciclo total: {estadisticasRegimen.cicloTotal} días</p>
                <p className="text-slate-600">• Descanso real: {estadisticasRegimen.diasDescansoReal} días</p>
                <p className="text-slate-600">• Perf. 1er ciclo: {estadisticasRegimen.diasPerforacionPorCiclo} días</p>
                <p className="text-slate-600">• Perf. normal: {estadisticasRegimen.diasPerforacionCicloNormal} días</p>
              </div>

              {/* Botones de acción */}
              <div className="space-y-2">
                <Button onClick={handleGenerar} className="w-full bg-green-600 hover:bg-green-700">
                  <Play className="mr-2 h-4 w-4" />
                  Generar Cronograma
                </Button>
                <Button onClick={handleReset} variant="outline" className="w-full">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reiniciar
                </Button>
              </div>

              {/* Casos de prueba */}
              <div className="space-y-2">
                <Label>Casos de Prueba</Label>
                <div className="grid grid-cols-2 gap-2">
                  {CASOS_PRUEBA.map((caso, idx) => (
                    <Button
                      key={idx}
                      variant="secondary"
                      size="sm"
                      onClick={() => handleCasoPrueba(caso)}
                      className="text-xs"
                    >
                      {caso.nombre}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Panel Principal */}
          <div className="lg:col-span-3 space-y-6">
            {/* Panel de Errores */}
            {resultado && resultado.errores.length > 0 && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle 
                  className="cursor-pointer flex items-center justify-between"
                  onClick={() => setErroresExpandidos(!erroresExpandidos)}
                >
                  <span>Se encontraron {resultado.errores.length} problema(s)</span>
                  {erroresExpandidos ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </AlertTitle>
                {erroresExpandidos && (
                  <AlertDescription className="mt-3 space-y-2">
                    {Object.entries(agruparErrores(resultado.errores)).map(([tipo, dias]) => {
                      const info = getTipoErrorInfo(tipo);
                      return (
                        <div key={tipo} className="flex items-start gap-2">
                          <Badge variant={info.variant} className="shrink-0">
                            {info.label} ({dias.length})
                          </Badge>
                          <span className="text-sm">Días: {dias.join(', ')}</span>
                        </div>
                      );
                    })}
                  </AlertDescription>
                )}
              </Alert>
            )}

            {/* Mensaje de éxito */}
            {resultado && resultado.errores.length === 0 && (
              <Alert variant="success">
                <CheckCircle2 className="h-4 w-4" />
                <AlertTitle>¡Cronograma válido!</AlertTitle>
                <AlertDescription>
                  Todos los días tienen exactamente 2 supervisores perforando.
                </AlertDescription>
              </Alert>
            )}

            {/* Tabla del Cronograma */}
            {resultado && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Cronograma de Supervisores
                  </CardTitle>
                  <CardDescription>
                    Desplázate horizontalmente para ver todos los días →
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto overflow-y-visible pb-4" style={{ maxWidth: '100%' }}>
                    <table className="border-collapse min-w-max">
                      <thead>
                        <tr>
                          <th className="sticky left-0 z-10 bg-slate-100 px-3 py-2 text-left font-semibold text-slate-700 border border-slate-300 min-w-[60px]">
                            Día
                          </th>
                          {Array.from({ length: resultado.estadisticas.totalDias }, (_, i) => {
                            const count = resultado.perforandoPorDia[i];
                            const s3Activo = resultado.cronogramas[2][i] !== STATES.VACIO;
                            const esError = (count === 3) || (count === 1 && s3Activo) || (count === 0 && s3Activo);
                            const esAdvertencia = count === 1 && s3Activo;
                            
                            return (
                              <th
                                key={i}
                                className={cn(
                                  "px-2 py-2 text-center font-semibold border border-slate-300 min-w-[40px]",
                                  esError && !esAdvertencia && "bg-red-100 text-red-700",
                                  esAdvertencia && "bg-yellow-100 text-yellow-700",
                                  !esError && "bg-slate-100 text-slate-700"
                                )}
                              >
                                {i}
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody>
                        {['S1', 'S2', 'S3'].map((nombre, idx) => (
                          <tr key={nombre}>
                            <td className="sticky left-0 z-10 bg-slate-50 px-3 py-2 font-semibold text-slate-700 border border-slate-300">
                              {nombre}
                            </td>
                            {resultado.cronogramas[idx].slice(0, resultado.estadisticas.totalDias).map((estado, dia) => {
                              const color = getColorEstado(estado);
                              const nombreEstado = getNombreEstado(estado);
                              
                              return (
                                <td
                                  key={dia}
                                  className="px-2 py-2 text-center text-xs font-bold border border-slate-300 min-w-[40px]"
                                  style={{ backgroundColor: color }}
                                  title={`${nombre} - Día ${dia}: ${nombreEstado}`}
                                >
                                  {estado}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                        {/* Fila de conteo */}
                        <tr>
                          <td className="sticky left-0 z-10 bg-slate-100 px-3 py-2 font-semibold text-slate-700 border border-slate-300">
                            #P
                          </td>
                          {resultado.perforandoPorDia.slice(0, resultado.estadisticas.totalDias).map((count, dia) => {
                            const s3Activo = resultado.cronogramas[2][dia] !== STATES.VACIO;
                            const esError = (count === 3) || (count === 0 && s3Activo);
                            const esAdvertencia = count === 1 && s3Activo;
                            const esCorrecto = count === 2;
                            
                            return (
                              <td
                                key={dia}
                                className={cn(
                                  "px-2 py-2 text-center font-bold border border-slate-300",
                                  esCorrecto && "bg-green-100 text-green-700",
                                  esAdvertencia && "bg-yellow-100 text-yellow-700",
                                  esError && "bg-red-100 text-red-700",
                                  !esCorrecto && !esAdvertencia && !esError && "bg-slate-50"
                                )}
                              >
                                {count}
                              </td>
                            );
                          })}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  {/* Leyenda */}
                  <div className="mt-4 flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded" style={{ backgroundColor: '#3b82f6' }}></div>
                      <span>S = Subida</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded" style={{ backgroundColor: '#fbbf24' }}></div>
                      <span>I = Inducción</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded" style={{ backgroundColor: '#22c55e' }}></div>
                      <span>P = Perforación</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded" style={{ backgroundColor: '#ef4444' }}></div>
                      <span>B = Bajada</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded" style={{ backgroundColor: '#9ca3af' }}></div>
                      <span>D = Descanso</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded border border-slate-300" style={{ backgroundColor: '#fff' }}></div>
                      <span>- = Vacío</span>
                    </div>
                  </div>
                  
                  {/* Leyenda de conteo */}
                  <div className="mt-3 flex flex-wrap gap-4 text-sm border-t pt-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="success">2</Badge>
                      <span>= 2 perforando (correcto)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="warning">1</Badge>
                      <span>= 1 perforando (advertencia)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive">3/0</Badge>
                      <span>= 3 o 0 perforando (error)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Estadísticas */}
            {resultado && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Estadísticas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-slate-50 rounded-lg p-4 text-center">
                      <p className="text-2xl font-bold text-slate-800">{resultado.estadisticas.totalDias}</p>
                      <p className="text-sm text-slate-600">Total Días</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4 text-center">
                      <p className="text-2xl font-bold text-green-700">{resultado.estadisticas.diasPerforacionCompletados}</p>
                      <p className="text-sm text-green-600">Días Perforación</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                      <p className="text-2xl font-bold text-blue-700">{resultado.estadisticas.diaEntradaS3}</p>
                      <p className="text-sm text-blue-600">Entrada S3 (día)</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-4 text-center">
                      <p className="text-2xl font-bold text-amber-700">{resultado.estadisticas.diaPrimeraBajadaS1}</p>
                      <p className="text-sm text-amber-600">1ra Bajada S1 (día)</p>
                    </div>
                  </div>
                  
                  {/* Barra de progreso */}
                  <div className="mt-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progreso de Perforación</span>
                      <span>{Math.round((resultado.estadisticas.diasPerforacionCompletados / resultado.estadisticas.diasPerforacionRequeridos) * 100)}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div
                        className="bg-green-500 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, (resultado.estadisticas.diasPerforacionCompletados / resultado.estadisticas.diasPerforacionRequeridos) * 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Mensaje inicial */}
            {!resultado && (
              <Card>
                <CardContent className="py-12 text-center">
                  <HardHat className="h-16 w-16 mx-auto text-slate-300 mb-4" />
                  <h3 className="text-xl font-semibold text-slate-600 mb-2">
                    Configura los parámetros
                  </h3>
                  <p className="text-slate-500">
                    Ajusta el régimen de trabajo y haz clic en "Generar Cronograma" para ver el resultado.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
