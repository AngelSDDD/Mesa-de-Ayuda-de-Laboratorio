# Mesa de ayuda del laboratorio de cómputo

Aplicación web para registrar fallas de equipos en el laboratorio de cómputo, persistir incidencias en `localStorage`, filtrar por estado (`Todos`, `Pendientes`, `Resueltos`), mantener conteos generales actualizados entre turnos e incorporar metadatos básicos de SEO y mejoras visuales asistidas por IA.

## Estructura del proyecto

- `index.html`: estructura semántica del formulario de registro, filtros de estado, resumen de conteos, bitácora y metadatos SEO / JSON-LD.
- `styles.css`: paleta rojo/naranja, diseño responsivo, microinteracciones y animaciones de transición.
- `app.js`: validación de campos, generación de folio único, persistencia en `localStorage`, filtrado por estado y cálculo de conteos globales.
- `README.md`: instrucciones de ejecución, alcance de mejoras con IA y documentación del proyecto.

## Mejoras incorporadas con IA (Segunda entrega)

- **Persistencia local:** almacenamiento automático de reportes y folios consecutivos mediante `localStorage` para conservar los datos al recargar el navegador.
- **Filtros y conteos globales:** filtrado por estado (`Todos`, `Pendientes`, `Resueltos`) sin alterar el arreglo original ni los indicadores generales de total, pendientes y resueltos.
- **Mejora visual y animaciones:** rediseño de tarjetas, botones, controles de formulario y estados mediante animaciones CSS suaves (`subirSuave`, `aparecerTarjeta`, `sacudirError` y `pulsoSuave`) conservando la paleta original en tonos rojo y naranja.
- **Optimización SEO básica:** incorporación de etiquetas `meta` descriptivas, Open Graph y datos estructurados JSON-LD en `index.html`.

## Pasos para ejecutar la aplicación

1. Descarga o clona el repositorio `https://github.com/AngelSDDD/Mesa-de-Ayuda-de-Laboratorio`.
2. Verifica que `index.html`, `styles.css`, `app.js` y `README.md` estén en la misma carpeta.
3. Abre `index.html` directamente en tu navegador web (Chrome, Edge o Firefox) o ejecútalo mediante Live Server / Live Preview en Visual Studio Code.
4. Captura **Equipo**, **Tipo de falla**, **Prioridad** y **Descripción de la falla**, y presiona **Registrar incidencia**.