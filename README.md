#  Cronograma de Supervisores de Perforación

Sistema de planificación de turnos para supervisores mineros desarrollado en React.

##  Descripción

Esta aplicación permite generar automáticamente un cronograma de turnos para 3 supervisores de perforación en una empresa minera, cumpliendo las siguientes reglas fundamentales:

1. ✅ Siempre debe haber **EXACTAMENTE 2 supervisores perforando**
2. ❌ NUNCA deben estar 3 supervisores perforando al mismo tiempo
3. ❌ NUNCA debe haber solo 1 supervisor perforando (una vez que S3 entró)
4.  El Supervisor 1 (S1) SIEMPRE cumple el régimen completo sin modificaciones
5.  Los Supervisores 2 y 3 (S2, S3) se ajustan para cumplir las reglas

##  Estados de un Supervisor

| Estado | Código | Color | Descripción |
|--------|--------|-------|-------------|
| Subida | S | 🔵 Azul | Viaje al campo (1 día) |
| Inducción | I | 🟡 Amarillo | Capacitación (1-5 días) |
| Perforación | P | 🟢 Verde | Trabajo efectivo |
| Bajada | B | 🔴 Rojo | Retorno (1 día) |
| Descanso | D | ⚫ Gris | Días libres |
| Vacío | - | ⚪ Blanco | No activo |

## 🚀 Instalación y Ejecución

### Requisitos Previos
- Node.js (v14 o superior)
- npm (v6 o superior)

### Instalación Local

```bash
# Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>

# Navegar al directorio
cd supervisor-scheduler-react

# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm start
```

La aplicación estará disponible en `http://localhost:3000`

### Build para Producción

```bash
npm run build
```

Esto genera una carpeta `build/` con los archivos optimizados para producción.


##  Casos de Prueba Obligatorios

La aplicación incluye botones de acceso rápido para los siguientes casos de prueba:

| Caso | Régimen | Inducción | Días Perforación |
|------|---------|-----------|------------------|
| 1 | 14x7 | 5 días | 90 días |
| 2 | 21x7 | 3 días | 90 días |
| 3 | 10x5 | 2 días | 90 días |
| 4 | 14x6 | 4 días | 95 días |

##  Tecnologías Utilizadas

- **React** - Librería de UI
- **JavaScript ES6+** - Lenguaje de programación
- **CSS3** - Estilos y animaciones
- **Create React App** - Configuración del proyecto

##  Estructura del Proyecto

```
supervisor-scheduler-react/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ScheduleForm.js      # Formulario de configuración
│   │   ├── ScheduleForm.css
│   │   ├── ScheduleTable.js     # Tabla del cronograma
│   │   ├── ScheduleTable.css
│   │   ├── Legend.js            # Leyenda de estados
│   │   ├── Legend.css
│   │   ├── ErrorPanel.js        # Panel de errores
│   │   ├── ErrorPanel.css
│   │   ├── Statistics.js        # Estadísticas
│   │   └── Statistics.css
│   ├── utils/
│   │   └── schedulerAlgorithm.js # Algoritmo principal
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

##  Algoritmo

El algoritmo sigue la siguiente lógica:

1. **S1** se genera primero siguiendo el régimen completo sin modificaciones
2. **S3** se calcula para entrar justo a tiempo de cubrir cuando S1 baje por primera vez
3. **S2** se ajusta dinámicamente para:
   - Bajar cuando S3 empiece a perforar (evitar 3 perforando)
   - Volver antes de que S3 baje (mantener 2 perforando)
4. Se aplica una **optimización** iterativa para corregir conflictos restantes




