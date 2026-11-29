# Registro de pruebas

Pruebo al terminar cada tarea, al cerrar cada hito y antes de desplegar. Si una prueba falla, la marco como **Fallida**, creo una incidencia y apunto su número. Cuando esté arreglada repito la misma prueba, y solo entonces pasa a **Superada**.

## Plantilla

| ID | Requisito | Procedimiento | Esperado | Obtenido | Estado | Fecha / incidencia |
|----|-----------|---------------|----------|----------|--------|--------------------|
| P-00 | RFxx | pasos | qué debería pasar | qué pasó | Pendiente / Superada / Fallida | dd/mm/aaaa · #nº |

## Previstas (todas pendientes, aún no hay desarrollo)

| ID | Requisito | Procedimiento | Esperado | Obtenido | Estado | Fecha / incidencia |
|----|-----------|---------------|----------|----------|--------|--------------------|
| P-01 | RF04 Crear reserva | Afiliada con cargo reserva la sala en un tramo libre | Se guarda y sale en «Mis reservas» | — | Pendiente | |
| P-02 | RF05 Solapamientos | Reservar 10:00-12:00 y luego 11:00-13:00 (y 12:00-13:00) | Rechaza la segunda; acepta la de 12:00-13:00 | — | Pendiente | |
| P-03 | RF07 Modificar | Cambiar una reserva mía a un tramo libre y a uno ocupado | Guarda el primero y rechaza el segundo | — | Pendiente | |
| P-04 | RF07 Cancelar | Cancelar una reserva mía futura | Desaparece y el tramo queda libre | — | Pendiente | |
| P-05 | RF16 Cargo sindical | Afiliada sin cargo intenta reservar la sala (web y API) | No sale la opción; la API da 403 | — | Pendiente | |
| P-06 | RF15 Cita jurídica | Afiliada verificada pide cita en una franja libre | Queda registrada y la ve el gabinete | — | Pendiente | |
| P-07 | RF14 Afiliación | Pedir cita sin afiliación verificada | Se rechaza (403) con motivo | — | Pendiente | |
| P-08 | RF05 Validaciones | Reservar con fecha pasada, fuera de horario y por encima del aforo | Las tres se rechazan (400) | — | Pendiente | |
| P-09 | RF01 / RNF03 Acceso | Endpoint privado sin token, con token caducado y con rol equivocado | 401 o 403 según el caso | — | Pendiente | |
| P-10 | RF06 Aprobación | Reservar un recurso con aprobación; gestión aprueba una y rechaza otra | Pendiente, luego confirmada; el rechazo pide motivo | — | Pendiente | |
| P-11 | RF13 Confidenciales | Perfil sin permiso mira el calendario y la API de un recurso confidencial | Solo «ocupado», sin nombre ni motivo | — | Pendiente | |
| P-12 | RNF04 Concurrencia | Dos peticiones a la vez para el mismo tramo (Postman) | Solo se guarda una | — | Pendiente | |
