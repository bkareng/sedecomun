// Delegación de eventos: los manejadores están en la tabla, no en cada día.
// Así siguen funcionando aunque las celdas se vuelvan a crear al cambiar de mes.

// Clic para seleccionar
tabla.addEventListener("click", evento => {
  const celda = evento.target.closest("td[data-fecha]");   // sube hasta la celda del día
  if (!celda) return;   // se pulsó el título, la cabecera o un día de otro mes
  seleccionarDia(celda);
});

// Resaltado: solo días reservables y que no estén seleccionados
tabla.addEventListener("mouseover", evento => {
  const celda = evento.target.closest("td.reservable");
  if (!celda || celda.classList.contains("seleccionado")) return;
  celda.classList.add("resaltado");
});

tabla.addEventListener("mouseout", evento => {
  const celda = evento.target.closest("td.reservable");
  // relatedTarget: a dónde va el ratón. Si sigue dentro de la celda, no se quita
  if (!celda || celda.contains(evento.relatedTarget)) return;
  celda.classList.remove("resaltado");
});
