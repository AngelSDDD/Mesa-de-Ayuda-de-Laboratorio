const STORAGE_KEY = "lab_desk_reportes_v1";
const STORAGE_SEQ_KEY = "lab_desk_consecutivo_v1";

let reportes = [];
let consecutivo = 1;
let filtroActual = "Todos";

const form = document.getElementById("formReporte");
const btnLimpiar = document.getElementById("btnLimpiar");
const inputEquipo = document.getElementById("equipo");
const selectTipo = document.getElementById("tipo");
const selectPrioridad = document.getElementById("prioridad");
const inputDescripcion = document.getElementById("descripcion");
const msgError = document.getElementById("msgError");
const contenedorLista = document.getElementById("contenedorLista");
const textoContador = document.getElementById("contador");
const botonesFiltro = document.querySelectorAll(".btn-filtro");

function cargarDatos() {
  try {
    const guardados = localStorage.getItem(STORAGE_KEY);
    const seqGuardado = localStorage.getItem(STORAGE_SEQ_KEY);

    if (guardados) {
      const parsed = JSON.parse(guardados);
      if (Array.isArray(parsed)) {
        reportes = parsed;
      }
    }

    if (seqGuardado && !Number.isNaN(Number(seqGuardado))) {
      consecutivo = Math.max(1, Number(seqGuardado));
    } else if (reportes.length > 0) {
      consecutivo = reportes.length + 1;
    }
  } catch (err) {
    reportes = [];
    consecutivo = 1;
  }
}

function guardarDatos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reportes));
    localStorage.setItem(STORAGE_SEQ_KEY, String(consecutivo));
  } catch (err) {
  }
}

function mostrarError(texto) {
  msgError.textContent = texto;
  msgError.classList.remove("visible");
  void msgError.offsetWidth;
  msgError.classList.add("visible");
}

function ocultarError() {
  msgError.textContent = "";
  msgError.classList.remove("visible");
}

function actualizarContador() {
  let pendientes = 0;
  let resueltos = 0;

  for (let i = 0; i < reportes.length; i++) {
    if (reportes[i].estado === "Pendiente") {
      pendientes++;
    } else if (reportes[i].estado === "Resuelto") {
      resueltos++;
    }
  }

  textoContador.textContent =
    "Total: " + reportes.length + " · Pendientes: " + pendientes + " · Resueltos: " + resueltos;

  textoContador.classList.remove("actualizado");
  void textoContador.offsetWidth;
  textoContador.classList.add("actualizado");
  setTimeout(() => textoContador.classList.remove("actualizado"), 260);
}

function obtenerReportesFiltrados() {
  if (filtroActual === "Pendientes") {
    return reportes.filter((item) => item.estado === "Pendiente");
  }
  if (filtroActual === "Resueltos") {
    return reportes.filter((item) => item.estado === "Resuelto");
  }
  return reportes;
}

function pintarLista() {
  actualizarContador();
  contenedorLista.innerHTML = "";

  const visibles = obtenerReportesFiltrados();

  if (visibles.length === 0) {
    const mensajeVacio =
      reportes.length === 0
        ? "Aún no hay incidencias registradas."
        : "No hay incidencias registradas con el filtro «" + filtroActual + "».";

    contenedorLista.innerHTML = '<div class="vacio">' + mensajeVacio + "</div>";
    return;
  }

  for (let i = 0; i < visibles.length; i++) {
    const item = visibles[i];

    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.style.animationDelay = Math.min(i * 45, 220) + "ms";

    const top = document.createElement("div");
    top.className = "tarjeta-arriba";

    const grupoIzq = document.createElement("div");
    grupoIzq.className = "badges-grupo";

    const spanFolio = document.createElement("span");
    spanFolio.className = "folio";
    spanFolio.textContent = item.folio;

    const spanPrioridad = document.createElement("span");
    spanPrioridad.className = "badge-prioridad";
    spanPrioridad.textContent = "Prioridad: " + item.prioridad;

    grupoIzq.appendChild(spanFolio);
    grupoIzq.appendChild(spanPrioridad);

    const spanEstado = document.createElement("span");
    spanEstado.className =
      "estado " + (item.estado === "Pendiente" ? "pendiente" : "resuelto");
    spanEstado.textContent = item.estado;

    top.appendChild(grupoIzq);
    top.appendChild(spanEstado);

    const meta = document.createElement("p");
    meta.className = "datos";
    meta.textContent =
      "Equipo: " + item.equipo + " · Categoría: " + item.tipo + " · " + item.hora;

    const desc = document.createElement("p");
    desc.className = "desc";
    desc.textContent = item.descripcion;

    tarjeta.appendChild(top);
    tarjeta.appendChild(meta);
    tarjeta.appendChild(desc);

    if (item.estado === "Pendiente") {
      const btnResolver = document.createElement("button");
      btnResolver.type = "button";
      btnResolver.className = "btn-resolver";
      btnResolver.textContent = "Marcar como resuelto";

      btnResolver.addEventListener("click", function () {
        item.estado = "Resuelto";
        guardarDatos();
        pintarLista();
      });

      tarjeta.appendChild(btnResolver);
    }

    contenedorLista.appendChild(tarjeta);
  }
}

function guardarIncidencia() {
  const equipo = inputEquipo.value.trim();
  const tipo = selectTipo.value.trim();
  const prioridad = selectPrioridad.value.trim();
  const descripcion = inputDescripcion.value.trim();

  if (equipo === "" || tipo === "" || prioridad === "" || descripcion === "") {
    mostrarError("Completa todos los campos sin dejar espacios en blanco.");
    return;
  }

  ocultarError();

  const horaActual = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  reportes.push({
    id: Date.now() + "-" + consecutivo,
    folio: "INC-" + String(consecutivo).padStart(3, "0"),
    equipo: equipo,
    tipo: tipo,
    prioridad: prioridad,
    descripcion: descripcion,
    hora: horaActual,
    estado: "Pendiente"
  });

  consecutivo++;
  guardarDatos();
  form.reset();
  pintarLista();
}

for (let i = 0; i < botonesFiltro.length; i++) {
  botonesFiltro[i].addEventListener("click", function () {
    filtroActual = this.getAttribute("data-filtro");

    for (let j = 0; j < botonesFiltro.length; j++) {
      botonesFiltro[j].classList.remove("activo");
    }
    this.classList.add("activo");

    pintarLista();
  });
}

if (btnLimpiar) {
  btnLimpiar.addEventListener("click", function () {
    ocultarError();
  });
}

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    guardarIncidencia();
  });
}

cargarDatos();
pintarLista();