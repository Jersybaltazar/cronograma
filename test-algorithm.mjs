// Script para probar el algoritmo
import { generarCronograma, STATES } from './src/utils/schedulerAlgorithm.js';

function testCaso(nombre, config) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`${nombre}: ${config.diasTrabajo}x${config.diasDescanso}, ${config.diasInduccion} ind, ${config.diasPerforacionTotal} días`);
  console.log(`${'='.repeat(60)}`);
  
  const resultado = generarCronograma(config);
  
  console.log(`Errores: ${resultado.errores.length}`);
  resultado.errores.slice(0, 10).forEach(e => console.log(`  - ${e.mensaje}`));
  if (resultado.errores.length > 10) {
    console.log(`  ... y ${resultado.errores.length - 10} errores más`);
  }
  
  // Mostrar primeros 35 días
  console.log('\nPrimeros 35 días:');
  console.log('Día:', Array.from({length: 35}, (_, i) => String(i).padStart(3)).join(''));
  console.log('S1: ', resultado.cronogramas[0].slice(0, 35).map(s => s.padStart(3)).join(''));
  console.log('S2: ', resultado.cronogramas[1].slice(0, 35).map(s => s.padStart(3)).join(''));
  console.log('S3: ', resultado.cronogramas[2].slice(0, 35).map(s => s.padStart(3)).join(''));
  console.log('#P: ', resultado.perforandoPorDia.slice(0, 35).map(n => String(n).padStart(3)).join(''));
  
  // Verificar regla de 2 perforando
  const diasS3Activo = resultado.cronogramas[2].filter(s => s !== '-').length > 0;
  const primerDiaS3Activo = resultado.cronogramas[2].findIndex(s => s !== '-');
  
  let diasMal = [];
  for (let i = primerDiaS3Activo; i < resultado.perforandoPorDia.length; i++) {
    if (resultado.perforandoPorDia[i] !== 2 && resultado.cronogramas[2][i] !== '-') {
      diasMal.push({ dia: i, count: resultado.perforandoPorDia[i] });
    }
  }
  
  console.log(`\nDías con != 2 perforando (después de S3 activo): ${diasMal.length}`);
  if (diasMal.length > 0 && diasMal.length <= 10) {
    diasMal.forEach(d => console.log(`  Día ${d.dia}: ${d.count} perforando`));
  }
  
  return resultado.errores.length;
}

// Ejecutar los 4 casos de prueba
const casos = [
  { nombre: "Caso 1", diasTrabajo: 14, diasDescanso: 7, diasInduccion: 5, diasPerforacionTotal: 90 },
  { nombre: "Caso 2", diasTrabajo: 21, diasDescanso: 7, diasInduccion: 3, diasPerforacionTotal: 90 },
  { nombre: "Caso 3", diasTrabajo: 10, diasDescanso: 5, diasInduccion: 2, diasPerforacionTotal: 90 },
  { nombre: "Caso 4", diasTrabajo: 14, diasDescanso: 6, diasInduccion: 4, diasPerforacionTotal: 95 },
];

let totalErrores = 0;
casos.forEach(caso => {
  totalErrores += testCaso(caso.nombre, caso);
});

console.log(`\n${'='.repeat(60)}`);
console.log(`RESUMEN: ${totalErrores} errores totales en los 4 casos`);
console.log(`${'='.repeat(60)}`);
