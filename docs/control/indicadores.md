# Indicadores de calidad

Los repaso al terminar cada funcionalidad importante y al cerrar cada hito (H1 a H7). Si uno no sale, abro una incidencia.

| ID | Indicador y cómo lo compruebo | Aceptable | Cuándo |
|----|-------------------------------|-----------|--------|
| IND-01 | Requisitos esenciales hechos: cuento los «Cumplido» en `requisitos.md` | 100 % al terminar | Cada hito |
| IND-02 | Sin reservas solapadas: intento reservar el mismo recurso con horarios que se pisan | Rechaza la segunda y avisa | Tras T17 |
| IND-03 | Validaciones: envío campos vacíos, fecha pasada, fin antes que inicio | No se guarda y sale mensaje claro | Al acabar cada formulario |
| IND-04 | Control de acceso: pruebo con cada perfil lo que no le toca | 401/403 y sin opción en la web | Tras T12-T13 |
| IND-05 | Afiliación: pido cita sin afiliación verificada | No deja y explica por qué | Tras T18 |
| IND-06 | Seguridad de datos: contraseñas cifradas, endpoints protegidos, nada sensible en logs | Sin datos expuestos | Antes de T33 |
| IND-07 | Integridad: miro MySQL tras cancelar o modificar | Sin registros huérfanos | Tras T16 |
| IND-08 | Móvil: pantallas en 360, 768 y 1280 px | Sin scroll horizontal | Al cerrar la interfaz |
| IND-09 | Accesibilidad: Lighthouse, contraste y teclado | Lighthouse ≥ 90 | T30 |
| IND-10 | Errores críticos: issues críticas o altas abiertas | 0 al cierre de cada hito | Cada hito |
| IND-11 | Cumplimiento de hitos: tareas previstas frente a terminadas en la fecha de cada hito (H1 a H7) | ≥ 80 % de las tareas del hito terminadas | Cada hito |

## Revisiones

| Hito | Fecha | Qué cumple | Qué no cumple | Qué hago |
|------|-------|------------|---------------|----------|
| H1 (27/11/2026) | | | | |
| H2 (25/12/2026) | | | | |
| H3 (05/03/2027) | | | | |
| H4 (16/04/2027) | | | | |
| H5 (07/05/2027) | | | | |
| H6 (14/05/2027) | | | | |
| H7 (11/06/2027) | | | | |
