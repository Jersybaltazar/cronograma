/**
 * ============================================================================
 * ALGORITMO v15.0 - CONSTRUCCIÓN CON CORRECCIÓN MEJORADA
 * ============================================================================
 * 
 * El problema principal: cuando un supervisor tiene S (Subida), ese día NO perfora.
 * Si ese día coincide con que otro también no perfora, quedamos con solo 1 P.
 * 
 * Solución: En la corrección, cuando detectamos count<2 y alguno tiene S,
 * lo movemos hacia atrás (S→P) y reinsertamos S en otro lugar del ciclo.
 */

export const STATES = {
  SUBIDA: 'S',
  INDUCCION: 'I',
  PERFORACION: 'P',
  BAJADA: 'B',
  DESCANSO: 'D',
  VACIO: '-'
};

export function generarCronograma({ diasTrabajo, diasDescanso, diasInduccion, diasPerforacionTotal }) {
  diasTrabajo = Math.max(3, diasTrabajo || 14);
  diasDescanso = Math.max(2, diasDescanso || 7);
  diasInduccion = Math.max(1, Math.min(5, diasInduccion || 1));
  diasPerforacionTotal = Math.max(1, diasPerforacionTotal || 90);
  
  const ciclo = diasTrabajo + diasDescanso;
  const totalDias = diasPerforacionTotal * 3;
  const maxPerf = diasTrabajo - 1;
  const diasDescReales = diasDescanso - 1;
  const perfPrimerCiclo = maxPerf - diasInduccion;
  
  // ========================================
  // GENERAR S1 (FIJO)
  // ========================================
  const S1 = [];
  let esPrimerCiclo = true;
  while (S1.length < totalDias) {
    S1.push(STATES.SUBIDA);
    if (esPrimerCiclo) {
      for (let i = 0; i < diasInduccion; i++) S1.push(STATES.INDUCCION);
    }
    const diasP = esPrimerCiclo ? perfPrimerCiclo : maxPerf;
    for (let i = 0; i < diasP; i++) S1.push(STATES.PERFORACION);
    S1.push(STATES.BAJADA);
    for (let i = 0; i < diasDescReales; i++) S1.push(STATES.DESCANSO);
    esPrimerCiclo = false;
  }
  S1.length = totalDias;
  
  const diaPrimeraBajadaS1 = S1.indexOf(STATES.BAJADA);
  
  // ========================================
  // GENERAR S2 Y S3
  // ========================================
  const S2 = new Array(totalDias).fill(STATES.VACIO);
  const S3 = new Array(totalDias).fill(STATES.VACIO);
  
  // S2: Comienza día 0, extiende P para cubrir el gap de S1
  let pos = 0;
  S2[pos++] = STATES.SUBIDA;
  for (let i = 0; i < diasInduccion; i++) S2[pos++] = STATES.INDUCCION;
  
  const finGapS1 = diaPrimeraBajadaS1 + diasDescanso;
  while (pos <= finGapS1 + 2 && pos < totalDias) S2[pos++] = STATES.PERFORACION;
  S2[pos++] = STATES.BAJADA;
  for (let i = 0; i < diasDescReales && pos < totalDias; i++) S2[pos++] = STATES.DESCANSO;
  
  // S3: Entra para perforar desde la bajada de S1
  const diaS3EmpiezaP = diaPrimeraBajadaS1;
  const diaS3Entra = Math.max(0, diaS3EmpiezaP - diasInduccion - 1);
  
  pos = diaS3Entra;
  S3[pos++] = STATES.SUBIDA;
  for (let i = 0; i < diasInduccion && pos < totalDias; i++) S3[pos++] = STATES.INDUCCION;
  const diasPerfS3Inicial = maxPerf + 4;
  for (let i = 0; i < diasPerfS3Inicial && pos < totalDias; i++) S3[pos++] = STATES.PERFORACION;
  S3[pos++] = STATES.BAJADA;
  for (let i = 0; i < diasDescReales && pos < totalDias; i++) S3[pos++] = STATES.DESCANSO;
  
  // Función para agregar ciclo normal
  const agregarCiclo = (cron, inicio) => {
    if (inicio >= totalDias) return inicio;
    let p = inicio;
    cron[p++] = STATES.SUBIDA;
    for (let i = 0; i < maxPerf && p < totalDias; i++) cron[p++] = STATES.PERFORACION;
    if (p < totalDias) cron[p++] = STATES.BAJADA;
    for (let i = 0; i < diasDescReales && p < totalDias; i++) cron[p++] = STATES.DESCANSO;
    return p;
  };
  
  // Encontrar última posición usada
  let posS2 = 0, posS3 = 0;
  for (let i = totalDias - 1; i >= 0; i--) {
    if (S2[i] !== STATES.VACIO && posS2 === 0) posS2 = i + 1;
    if (S3[i] !== STATES.VACIO && posS3 === 0) posS3 = i + 1;
    if (posS2 && posS3) break;
  }
  
  while (posS2 < totalDias) posS2 = agregarCiclo(S2, posS2);
  while (posS3 < totalDias) posS3 = agregarCiclo(S3, posS3);
  
  const diaS3Activo = diaS3EmpiezaP;
  
  // ========================================
  // HELPERS
  // ========================================
  const contarP = (dia) => {
    return (S1[dia] === STATES.PERFORACION ? 1 : 0) +
           (S2[dia] === STATES.PERFORACION ? 1 : 0) +
           (S3[dia] === STATES.PERFORACION ? 1 : 0);
  };
  
  const contarPHaciaAtras = (cron, dia) => {
    let c = 0;
    for (let i = dia - 1; i >= 0 && cron[i] === STATES.PERFORACION; i--) c++;
    return c;
  };
  
  const contarDHaciaAtras = (cron, dia) => {
    let c = 0;
    for (let i = dia - 1; i >= 0 && (cron[i] === STATES.DESCANSO || cron[i] === STATES.BAJADA); i--) c++;
    return c;
  };
  
  const minDescanso = Math.max(1, diasDescReales - 2);
  
  // ========================================
  // CORRECCIÓN MULTI-FASE
  // ========================================
  
  for (let fase = 0; fase < 5; fase++) {
    for (let ronda = 0; ronda < 200; ronda++) {
      let cambios = false;
      
      for (let dia = diaS3Activo; dia < totalDias - 3; dia++) {
        const count = contarP(dia);
        if (count === 2) continue;
        
        // ========== COUNT < 2 ==========
        if (count < 2) {
          // ESTRATEGIA 1: Si alguno tiene S, moverlo hacia adelante (S→P)
          for (const cron of [S2, S3]) {
            if (cron[dia] === STATES.SUBIDA) {
              // Si el día anterior es D, podemos "absorber" este S
              if (dia > 0 && cron[dia - 1] === STATES.DESCANSO) {
                // Convertir D anterior en S, y S actual en P
                cron[dia - 1] = STATES.SUBIDA;
                cron[dia] = STATES.PERFORACION;
                cambios = true;
                break;
              }
              // Si el día anterior es P, extender P
              if (dia > 0 && cron[dia - 1] === STATES.PERFORACION) {
                const diasP = contarPHaciaAtras(cron, dia);
                if (diasP < maxPerf) {
                  cron[dia] = STATES.PERFORACION;
                  // Necesitamos insertar S en algún lugar
                  // Buscar el siguiente D y convertirlo en S
                  for (let k = dia + 1; k < Math.min(dia + maxPerf + 5, totalDias); k++) {
                    if (cron[k] === STATES.DESCANSO) {
                      cron[k] = STATES.SUBIDA;
                      // Los días después de S deberían ser P
                      for (let m = k + 1; m < Math.min(k + 1 + maxPerf, totalDias); m++) {
                        if (cron[m] === STATES.DESCANSO || cron[m] === STATES.VACIO) {
                          cron[m] = STATES.PERFORACION;
                        } else break;
                      }
                      break;
                    }
                  }
                  cambios = true;
                  break;
                }
              }
            }
          }
          if (cambios) continue;
          
          // ESTRATEGIA 2: Extender B→P
          for (const cron of [S2, S3]) {
            if (cron[dia] === STATES.BAJADA && dia > 0 && cron[dia - 1] === STATES.PERFORACION) {
              const diasP = contarPHaciaAtras(cron, dia);
              if (diasP < maxPerf) {
                cron[dia] = STATES.PERFORACION;
                if (dia + 1 < totalDias && cron[dia + 1] === STATES.DESCANSO) {
                  cron[dia + 1] = STATES.BAJADA;
                }
                cambios = true;
                break;
              }
            }
          }
          if (cambios) continue;
          
          // ESTRATEGIA 3: Adelantar ciclo desde D
          for (const cron of [S2, S3]) {
            if (cron[dia] === STATES.DESCANSO) {
              const diasD = contarDHaciaAtras(cron, dia);
              if (diasD >= minDescanso) {
                cron[dia] = STATES.SUBIDA;
                for (let m = dia + 1; m < Math.min(dia + 1 + maxPerf, totalDias); m++) {
                  if (cron[m] === STATES.DESCANSO || cron[m] === STATES.VACIO) {
                    cron[m] = STATES.PERFORACION;
                  } else break;
                }
                cambios = true;
                break;
              }
            }
          }
        }
        
        // ========== COUNT > 2 ==========
        if (count > 2) {
          const diasPS2 = contarPHaciaAtras(S2, dia) + (S2[dia] === STATES.PERFORACION ? 1 : 0);
          const diasPS3 = contarPHaciaAtras(S3, dia) + (S3[dia] === STATES.PERFORACION ? 1 : 0);
          
          // Verificar si mañana necesita ayuda (si recortamos, mañana podría quedar corto)
          const countManana = dia + 1 < totalDias ? contarP(dia + 1) : 0;
          
          // Recortar el que lleva más tiempo y cuyo recorte no deje mañana descubierto
          // Pero si hay 3 hoy, DEBEMOS recortar uno
          
          // Preferir recortar S2 si lleva más
          if (S2[dia] === STATES.PERFORACION && diasPS2 >= diasPS3 && diasPS2 > 1) {
            // Si mañana S2 también está en P, podemos recortar
            // O si mañana hay suficiente cobertura sin nosotros
            const manaConS2 = S2[dia + 1] === STATES.PERFORACION;
            if (countManana > 2 || manaConS2 || countManana >= 2) {
              S2[dia] = STATES.BAJADA;
              cambios = true;
              continue;
            }
          }
          
          // Recortar S3
          if (S3[dia] === STATES.PERFORACION && diasPS3 > 1) {
            const manaConS3 = S3[dia + 1] === STATES.PERFORACION;
            if (countManana > 2 || manaConS3 || countManana >= 2) {
              S3[dia] = STATES.BAJADA;
              cambios = true;
              continue;
            }
          }
          
          // Fallback: recortar cualquiera que tenga P
          if (S2[dia] === STATES.PERFORACION && diasPS2 > 1) {
            S2[dia] = STATES.BAJADA;
            cambios = true;
            continue;
          }
          if (S3[dia] === STATES.PERFORACION && diasPS3 > 1) {
            S3[dia] = STATES.BAJADA;
            cambios = true;
            continue;
          }
        }
      }
      
      if (!cambios) break;
    }
    
    limpiarPatrones(S2, totalDias);
    limpiarPatrones(S3, totalDias);
  }
  
  // ========================================
  // ESTADÍSTICAS
  // ========================================
  const errores = [];
  const perforandoPorDia = [];
  let diasConDosP = 0;
  
  for (let dia = 0; dia < totalDias; dia++) {
    const count = contarP(dia);
    perforandoPorDia.push(count);
    if (count >= 2) diasConDosP++;
    
    if (dia >= diaS3Activo) {
      if (count === 3) errores.push({ dia, tipo: 'TRES', mensaje: `Día ${dia}: 3 perforando` });
      if (count === 1) errores.push({ dia, tipo: 'UNO', mensaje: `Día ${dia}: Solo 1 perforando` });
      if (count === 0) errores.push({ dia, tipo: 'CERO', mensaje: `Día ${dia}: 0 perforando` });
    }
  }
  
  let diasAMostrar = totalDias;
  let cont = 0;
  for (let i = 0; i < totalDias; i++) {
    if (perforandoPorDia[i] >= 2) cont++;
    if (cont >= diasPerforacionTotal) {
      diasAMostrar = Math.min(i + ciclo, totalDias);
      break;
    }
  }
  
  return {
    cronogramas: [S1.slice(0, diasAMostrar), S2.slice(0, diasAMostrar), S3.slice(0, diasAMostrar)],
    perforandoPorDia: perforandoPorDia.slice(0, diasAMostrar),
    errores: errores.filter(e => e.dia < diasAMostrar),
    estadisticas: {
      totalDias: diasAMostrar,
      diasPerforacionCompletados: Math.min(diasConDosP, diasPerforacionTotal),
      diasPerforacionRequeridos: diasPerforacionTotal,
      diaEntradaS3: diaS3Entra,
      diaPrimeraBajadaS1: diaPrimeraBajadaS1
    }
  };
}

function limpiarPatrones(cron, totalDias) {
  for (let i = 0; i < totalDias - 1; i++) {
    if (cron[i] === STATES.PERFORACION && cron[i + 1] === STATES.DESCANSO) cron[i + 1] = STATES.BAJADA;
    if (cron[i] === STATES.SUBIDA && cron[i + 1] === STATES.SUBIDA) cron[i + 1] = STATES.PERFORACION;
    if (cron[i] === STATES.SUBIDA && cron[i + 1] === STATES.BAJADA) cron[i + 1] = STATES.PERFORACION;
    if (cron[i] === STATES.BAJADA && cron[i + 1] === STATES.BAJADA) cron[i + 1] = STATES.DESCANSO;
    if (cron[i] === STATES.SUBIDA && cron[i + 1] === STATES.DESCANSO) cron[i + 1] = STATES.PERFORACION;
  }
}

export function getColorEstado(estado) {
  return { [STATES.SUBIDA]: '#3b82f6', [STATES.INDUCCION]: '#f59e0b', [STATES.PERFORACION]: '#22c55e', [STATES.BAJADA]: '#ef4444', [STATES.DESCANSO]: '#9ca3af', [STATES.VACIO]: '#ffffff' }[estado] || '#ffffff';
}

export function getNombreEstado(estado) {
  return { [STATES.SUBIDA]: 'Subida', [STATES.INDUCCION]: 'Inducción', [STATES.PERFORACION]: 'Perforación', [STATES.BAJADA]: 'Bajada', [STATES.DESCANSO]: 'Descanso', [STATES.VACIO]: 'Vacío' }[estado] || 'Desconocido';
}
