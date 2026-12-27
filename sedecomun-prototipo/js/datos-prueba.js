// Datos de prueba del calendario de SedeComún.
// En la Fase 6 estos datos llegarán desde el servidor.

// El calendario muestra un solo recurso
const recurso = {
  nombre: "Sala de asambleas / formación",
  aforo: 40
};

// Franjas que tiene la sala cada día
const franjas = ["09:00-11:00", "11:00-13:00", "16:00-18:00", "18:00-20:00"];

// Festivos y cierres (los fines de semana se calculan en el calendario)
const diasNoDisponibles = [
  { fecha: "2027-01-01", motivo: "Festivo: Año Nuevo" },
  { fecha: "2027-01-06", motivo: "Festivo: Reyes" },
  { fecha: "2027-01-15", motivo: "Cerrada por mantenimiento" },
  { fecha: "2027-02-19", motivo: "Fecha bloqueada: acto de la organización" },
  { fecha: "2027-03-19", motivo: "Festivo: San José" },
  { fecha: "2027-03-26", motivo: "Festivo: Viernes Santo" },
  { fecha: "2027-10-12", motivo: "Festivo: Fiesta Nacional" },
  { fecha: "2027-11-01", motivo: "Festivo: Todos los Santos" },
  { fecha: "2027-12-06", motivo: "Festivo: Día de la Constitución" },
  { fecha: "2027-12-08", motivo: "Festivo: Inmaculada" }
];

// Reservas de prueba (usuarios inventados)
const reservas = [
  // Días completos: tienen las 4 franjas ocupadas
  { recurso: recurso.nombre, fecha: "2027-01-12", franja: "09:00-11:00", usuario: "delegada01" },
  { recurso: recurso.nombre, fecha: "2027-01-12", franja: "11:00-13:00", usuario: "delegada02" },
  { recurso: recurso.nombre, fecha: "2027-01-12", franja: "16:00-18:00", usuario: "formacion" },
  { recurso: recurso.nombre, fecha: "2027-01-12", franja: "18:00-20:00", usuario: "formacion" },
  { recurso: recurso.nombre, fecha: "2027-02-09", franja: "09:00-11:00", usuario: "secretaria01" },
  { recurso: recurso.nombre, fecha: "2027-02-09", franja: "11:00-13:00", usuario: "secretaria01" },
  { recurso: recurso.nombre, fecha: "2027-02-09", franja: "16:00-18:00", usuario: "delegada01" },
  { recurso: recurso.nombre, fecha: "2027-02-09", franja: "18:00-20:00", usuario: "delegada03" },
  { recurso: recurso.nombre, fecha: "2027-03-16", franja: "09:00-11:00", usuario: "formacion" },
  { recurso: recurso.nombre, fecha: "2027-03-16", franja: "11:00-13:00", usuario: "formacion" },
  { recurso: recurso.nombre, fecha: "2027-03-16", franja: "16:00-18:00", usuario: "formacion" },
  { recurso: recurso.nombre, fecha: "2027-03-16", franja: "18:00-20:00", usuario: "formacion" },

  // Días con alguna reserva
  { recurso: recurso.nombre, fecha: "2027-01-07", franja: "09:00-11:00", usuario: "delegada02" },
  { recurso: recurso.nombre, fecha: "2027-01-20", franja: "16:00-18:00", usuario: "secretaria01" },
  { recurso: recurso.nombre, fecha: "2027-01-20", franja: "18:00-20:00", usuario: "delegada01" },
  { recurso: recurso.nombre, fecha: "2027-02-03", franja: "11:00-13:00", usuario: "delegada03" },
  { recurso: recurso.nombre, fecha: "2027-03-04", franja: "18:00-20:00", usuario: "secretaria02" },
  { recurso: recurso.nombre, fecha: "2027-04-14", franja: "09:00-11:00", usuario: "delegada01" }
];
