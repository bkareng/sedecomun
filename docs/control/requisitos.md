# Cumplimiento de requisitos

Estados: Pendiente, Cumplido (la prueba pasa y hay evidencia) o Con correcciones (falló y hay incidencia abierta). Cuando una prueba de `pruebas.md` cambia, actualizo aquí los requisitos que dependen de ella.

| ID | Requisito | Criterio de aceptación | Prueba | Evidencia | Estado |
|----|-----------|------------------------|--------|-----------|--------|
| RF01 | Sesión con roles | Solo entra quien tiene credenciales; las rutas privadas piden token | P-09 | Postman | Pendiente |
| RF04 | Crear reservas | Se guarda y aparece en calendario y «Mis reservas» | P-01 | Captura | Pendiente |
| RF05 | Rechazar solapamientos, aforo, horario y fechas pasadas | Rechaza e indica el motivo | P-02, P-08 | JUnit (T28) | Pendiente |
| RF06 | Aprobación de reservas | Con aprobación quedan pendientes; gestión aprueba o rechaza con motivo | P-10 | Registro | Pendiente |
| RF07 | Modificar y cancelar reservas propias | Solo las propias futuras; el tramo queda libre | P-03, P-04 | Registro y SQL | Pendiente |
| RF13 | Confidenciales como «ocupado» | Sin permiso no se ve nombre ni motivo, ni en la API | P-11 | Respuesta API | Pendiente |
| RF14 | Verificación de afiliación | Sin verificar no se pide cita (403) | P-07 | Registro | Pendiente |
| RF15 | Citas con el gabinete | La afiliada pide cita y el gabinete la ve | P-06 | Captura | Pendiente |
| RF16 | Sala sindical con cargo | Solo con cargo sindical | P-05 | Captura del 403 | Pendiente |
| RNF01 | Adaptable a móvil | Desde 360 px sin scroll horizontal | IND-08 | Capturas | Pendiente |
| RNF03 | Permisos en el servidor | Sin permiso, 403 aunque no pase por la web | P-09 | Postman | Pendiente |
| RNF04 | Solapamientos en transacción | Dos peticiones a la vez no reservan lo mismo | P-12 | Postman | Pendiente |
| RNF05 | Reserva en tres pasos | Crear una reserva no pasa de tres pasos | Evaluación (T2) | Fichas | Pendiente |
| RNF06 | Accesibilidad WCAG 2.1 AA básica | Teclado, contraste y etiquetas; Lighthouse ≥ 90 | IND-09 | Informe Lighthouse | Pendiente |
| RNF08 | Solo datos imprescindibles | Sin datos de asistentes; de la afiliación, solo si está verificada | IND-06 | Revisión de la BD | Pendiente |# Cumplimiento de requisitos

Estados: Pendiente, Cumplido (la prueba pasa y hay evidencia) o Con correcciones (falló y hay incidencia abierta). Cuando una prueba de `pruebas.md` cambia, actualizo aquí los requisitos que dependen de ella.

| ID | Requisito | Criterio de aceptación | Prueba | Evidencia | Estado |
|----|-----------|------------------------|--------|-----------|--------|
| RF01 | Sesión con roles | Solo entra quien tiene credenciales; las rutas privadas piden token | P-09 | Postman | Pendiente |
| RF04 | Crear reservas | Se guarda y aparece en calendario y «Mis reservas» | P-01 | Captura | Pendiente |
| RF05 | Rechazar solapamientos, aforo, horario y fechas pasadas | Rechaza e indica el motivo | P-02, P-08 | JUnit (T28) | Pendiente |
| RF06 | Aprobación de reservas | Con aprobación quedan pendientes; gestión aprueba o rechaza con motivo | P-10 | Registro | Pendiente |
| RF07 | Modificar y cancelar reservas propias | Solo las propias futuras; el tramo queda libre | P-03, P-04 | Registro y SQL | Pendiente |
| RF13 | Confidenciales como «ocupado» | Sin permiso no se ve nombre ni motivo, ni en la API | P-11 | Respuesta API | Pendiente |
| RF14 | Verificación de afiliación | Sin verificar no se pide cita (403) | P-07 | Registro | Pendiente |
| RF15 | Citas con el gabinete | La afiliada pide cita y el gabinete la ve | P-06 | Captura | Pendiente |
| RF16 | Sala sindical con cargo | Solo con cargo sindical | P-05 | Captura del 403 | Pendiente |
| RNF01 | Adaptable a móvil | Desde 360 px sin scroll horizontal | IND-08 | Capturas | Pendiente |
| RNF03 | Permisos en el servidor | Sin permiso, 403 aunque no pase por la web | P-09 | Postman | Pendiente |
| RNF04 | Solapamientos en transacción | Dos peticiones a la vez no reservan lo mismo | P-12 | Postman | Pendiente |
| RNF05 | Reserva en tres pasos | Crear una reserva no pasa de tres pasos | Evaluación (T2) | Fichas | Pendiente |
| RNF06 | Accesibilidad WCAG 2.1 AA básica | Teclado, contraste y etiquetas; Lighthouse ≥ 90 | IND-09 | Informe Lighthouse | Pendiente |
| RNF08 | Solo datos imprescindibles | Sin datos de asistentes; de la afiliación, solo si está verificada | IND-06 | Revisión de la BD | Pendiente |
