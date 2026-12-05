let reportes = [];
let consecutivo = 1;

const form = document.getElementById("formReporte");
const btnGuardar = document.getElementById("btnGuardar");
const btnLimpiar = document.getElementById("btnLimpiar");
const inputEquipo = document.getElementById("equipo");
const selectTipo = document.getElementById("tipo");
const selectPrioridad = document.getElementById("prioridad");
const inputDescripcion = document.getElementById("descripcion");
const msgError = document.getElementById("msgError");
const contenedorLista = document.getElementById("contenedorLista");
const textoContador = document.getElementById("contador");

function obtenerClasePrioridad(prioridad) {
  if (prioridad === "Alta") return "prio-alta";
  if (prioridad === "Media") return "prio-media";
  return "prio-baja";
}

function actualizarContador() {
  let pendientes = 0;
  let resueltas = 0;

  for (let i = 0; i < reportes.length; i++) {
    if (reportes[i].estado === "Pendiente") {
      pendientes++;
    } else {
      resueltas++;
    }
  }

  textoContador.textContent =
    "Total: " + reportes.length + " · Pendientes: " + pendientes + " · Resueltas: " + resueltas;
}

function pintarLista() {
  actualizarContador();
  contenedorLista.innerHTML = "";

  if (reportes.length === 0) {
    contenedorLista.innerHTML =
      '<div class="estado-vacio">Sin incidencias registradas en este turno.</div>';
    return;
  }

  for (let i = 0; i < reportes.length; i++) {
    const item = reportes[i];

    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-incidencia";

    const top = document.createElement("div");
    top.className = "tarjeta-top";

    const grupoIzq = document.createElement("div");
    grupoIzq.className = "badges-grupo";

    const spanFolio = document.createElement("span");
    spanFolio.className = "folio";
    spanFolio.textContent = item.folio;

    const spanPrioridad = document.createElement("span");
    spanPrioridad.className = "badge-prioridad " + obtenerClasePrioridad(item.prioridad);
    spanPrioridad.textContent = "Prioridad: " + item.prioridad;

    grupoIzq.appendChild(spanFolio);
    grupoIzq.appendChild(spanPrioridad);

    const spanEstado = document.createElement("span");
    spanEstado.className =
      "badge-estado " + (item.estado === "Pendiente" ? "estado-pendiente" : "estado-resuelto");
    spanEstado.textContent = item.estado;

    top.appendChild(grupoIzq);
    top.appendChild(spanEstado);

    const meta = document.createElement("p");
    meta.className = "meta-incidencia";
    meta.textContent = "Equipo: " + item.equipo + " · Categoría: " + item.tipo + " · " + item.hora;

    const desc = document.createElement("p");
    desc.className = "descripcion-incidencia";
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
    msgError.textContent = "Completa todos los campos sin dejar espacios en blanco.";
    msgError.style.display = "block";
    return;
  }

  msgError.style.display = "none";

  const horaActual = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  reportes.push({
    folio: "INC-" + String(consecutivo).padStart(3, "0"),
    equipo: equipo,
    tipo: tipo,
    prioridad: prioridad,
    descripcion: descripcion,
    hora: horaActual,
    estado: "Pendiente"
  });

  consecutivo++;
  form.reset();
  pintarLista();
}

if (btnGuardar) {
  btnGuardar.addEventListener("click", guardarIncidencia);
}

if (btnLimpiar) {
  btnLimpiar.addEventListener("click", function () {
    msgError.style.display = "none";
  });
}

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    guardarIncidencia();
  });
}

pintarLista();