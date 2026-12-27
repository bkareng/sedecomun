// Calendario de disponibilidad de SedeComún.
// Usa los datos de datos-prueba.js, que se carga antes.

const nombresMeses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

// Fecha de hoy
const fechaActual = new Date();
const anioActual = fechaActual.getFullYear();
const mesActual = fechaActual.getMonth();   // 0 = enero
const diaActual = fechaActual.getDate();

// Mes que se está viendo y día elegido (cambian, por eso let)
let anioVisible = anioActual;
let mesVisible = mesActual;
let fechaSeleccionada = null;

// Elementos de la página
const tabla = document.getElementById("tabla-calendario");
const cuerpo = document.getElementById("dias");
const titulo = document.getElementById("titulo-mes");
const selectorMes = document.getElementById("selector-mes");
const selectorAnio = document.getElementById("selector-anio");
const botonAnterior = document.getElementById("mes-anterior");
const botonSiguiente = document.getElementById("mes-siguiente");
const campoFecha = document.getElementById("fecha");
const aviso = document.getElementById("aviso");
const detalle = document.getElementById("detalle");

const primerAnio = anioActual;
const ultimoAnio = anioActual + 3;

// Devuelve la fecha como "2027-01-07", igual que en los datos
function fechaISO(anio, mes, dia) {
  const mm = String(mes + 1).padStart(2, "0");
  const dd = String(dia).padStart(2, "0");
  return `${anio}-${mm}-${dd}`;
}

// Devuelve la fecha como "07 de enero de 2027"
function fechaTexto(fecha) {
  const [anio, mes, dia] = fecha.split("-");
  return `${dia} de ${nombresMeses[Number(mes) - 1].toLowerCase()} de ${anio}`;
}

function reservasDelDia(fecha) {
  return reservas.filter(r => r.recurso === recurso.nombre && r.fecha === fecha);
}

// Calcula el estado de un día. El orden de las comprobaciones importa.
function calcularEstado(fecha) {
  const hoy = fechaISO(anioActual, mesActual, diaActual);
  const diaSemana = new Date(fecha + "T00:00:00").getDay();   // 0 = domingo, 6 = sábado
  const bloqueado = diasNoDisponibles.find(d => d.fecha === fecha);

  if (fecha < hoy) {
    return { clase: "no-disponible", simbolo: "✕", texto: "Pasado", motivo: "es una fecha pasada" };
  }
  if (bloqueado) {
    return { clase: "no-disponible", simbolo: "✕", texto: "Cerrado", motivo: bloqueado.motivo };
  }
  if (diaSemana === 0 || diaSemana === 6) {
    return { clase: "no-disponible", simbolo: "✕", texto: "Cerrado", motivo: "la sede no abre los fines de semana" };
  }

  const ocupadas = reservasDelDia(fecha).length;
  if (ocupadas >= franjas.length) {
    return { clase: "completo", simbolo: "●", texto: "Lleno", motivo: "todas las franjas están reservadas" };
  }
  if (ocupadas > 0) {
    return { clase: "parcial", simbolo: "◐", texto: "Parcial", reservable: true };
  }
  return { clase: "disponible", simbolo: "✓", texto: "Libre", reservable: true };
}

// Celda de un día del mes anterior o del siguiente
function crearCeldaFuera(numero) {
  const celda = document.createElement("td");
  celda.classList.add("fuera-mes");
  celda.textContent = numero;
  return celda;
}

// Celda de un día del mes visible
function crearCeldaDia(dia) {
  const fecha = fechaISO(anioVisible, mesVisible, dia);
  const estado = calcularEstado(fecha);
  const celda = document.createElement("td");

  celda.dataset.fecha = fecha;
  celda.classList.add(estado.clase);
  if (estado.reservable) celda.classList.add("reservable");
  if (fecha === fechaSeleccionada) celda.classList.add("seleccionado");
  if (fecha === fechaISO(anioActual, mesActual, diaActual)) {
    celda.classList.add("hoy");
    celda.setAttribute("aria-current", "date");
  }
  celda.setAttribute("aria-label", `${fechaTexto(fecha)}: ${estado.texto}`);

  const numero = document.createElement("span");
  numero.classList.add("numero");
  numero.textContent = dia;

  const marca = document.createElement("span");
  marca.classList.add("marca");
  marca.textContent = estado.simbolo;

  const palabra = document.createElement("span");
  palabra.classList.add("palabra", "d-none", "d-sm-block");   // en móvil queda solo el símbolo
  palabra.textContent = estado.texto;

  celda.append(numero, marca, palabra);
  return celda;
}

function pintarCalendario() {
  titulo.textContent = `${nombresMeses[mesVisible]} ${anioVisible}`;
  selectorMes.value = mesVisible;
  selectorAnio.value = anioVisible;
  botonAnterior.disabled = anioVisible === primerAnio && mesVisible === 0;
  botonSiguiente.disabled = anioVisible === ultimoAnio && mesVisible === 11;

  // getDay() empieza en domingo; con (+6) % 7 el lunes pasa a ser 0
  const huecos = (new Date(anioVisible, mesVisible, 1).getDay() + 6) % 7;
  // El día 0 del mes siguiente es el último día de este mes
  const diasDelMes = new Date(anioVisible, mesVisible + 1, 0).getDate();
  const diasMesAnterior = new Date(anioVisible, mesVisible, 0).getDate();

  const celdas = [];
  for (let i = huecos - 1; i >= 0; i--) {
    celdas.push(crearCeldaFuera(diasMesAnterior - i));
  }
  for (let dia = 1; dia <= diasDelMes; dia++) {
    celdas.push(crearCeldaDia(dia));
  }
  for (let dia = 1; celdas.length % 7 !== 0; dia++) {
    celdas.push(crearCeldaFuera(dia));
  }

  cuerpo.textContent = "";   // borra el mes anterior
  for (let i = 0; i < celdas.length; i += 7) {
    const fila = document.createElement("tr");
    fila.append(...celdas.slice(i, i + 7));
    cuerpo.append(fila);
  }
}

// Franjas de un día. No se enseña quién reserva, por privacidad.
function mostrarDetalle(fecha) {
  const ocupadas = reservasDelDia(fecha).map(r => r.franja);
  detalle.textContent = "";

  const encabezado = document.createElement("h3");
  encabezado.classList.add("h6");
  encabezado.textContent = `Franjas del ${fechaTexto(fecha)}`;

  const lista = document.createElement("ul");
  lista.classList.add("list-group");
  for (const franja of franjas) {
    const elemento = document.createElement("li");
    elemento.classList.add("list-group-item", "d-flex", "justify-content-between");
    const libre = !ocupadas.includes(franja);
    elemento.textContent = franja;
    const etiqueta = document.createElement("span");
    etiqueta.classList.add("fw-semibold", libre ? "text-success-emphasis" : "text-info-emphasis");
    etiqueta.textContent = libre ? "✓ Libre" : "● Reservada";
    elemento.append(etiqueta);
    lista.append(elemento);
  }
  detalle.append(encabezado, lista);
}

function mostrarAviso(mensaje) {
  aviso.textContent = mensaje;
  aviso.classList.toggle("d-none", mensaje === "");
}

// Se llama desde delegacion_eventos.js
function seleccionarDia(celda) {
  const fecha = celda.dataset.fecha;
  const estado = calcularEstado(fecha);

  if (!estado.reservable) {
    mostrarAviso(`No se puede reservar el ${fechaTexto(fecha)}: ${estado.motivo}.`);
    return;
  }

  const anterior = cuerpo.querySelector(".seleccionado");
  if (anterior) anterior.classList.remove("seleccionado");

  celda.classList.remove("resaltado");
  celda.classList.add("seleccionado");
  fechaSeleccionada = fecha;
  campoFecha.value = fecha;

  mostrarAviso("");
  mostrarDetalle(fecha);
  console.log(`Día seleccionado: ${fechaTexto(fecha)}`);
}

// Cambia de mes. new Date ajusta el año solo (diciembre + 1 = enero)
function irAMes(anio, mes) {
  const nueva = new Date(anio, mes, 1);
  anioVisible = nueva.getFullYear();
  mesVisible = nueva.getMonth();
  mostrarAviso("");
  pintarCalendario();
}

// Rellenar los desplegables
nombresMeses.forEach((nombre, indice) => selectorMes.add(new Option(nombre, indice)));
for (let anio = primerAnio; anio <= ultimoAnio; anio++) {
  selectorAnio.add(new Option(anio, anio));
}

botonAnterior.addEventListener("click", () => irAMes(anioVisible, mesVisible - 1));
botonSiguiente.addEventListener("click", () => irAMes(anioVisible, mesVisible + 1));
selectorMes.addEventListener("change", () => irAMes(anioVisible, Number(selectorMes.value)));
selectorAnio.addEventListener("change", () => irAMes(Number(selectorAnio.value), mesVisible));
document.getElementById("boton-hoy").addEventListener("click", () => irAMes(anioActual, mesActual));

// Al pulsar "Borrar" en el formulario se quita también la selección
campoFecha.form.addEventListener("reset", () => {
  fechaSeleccionada = null;
  detalle.textContent = "";
  mostrarAviso("");
  pintarCalendario();
});

pintarCalendario();
