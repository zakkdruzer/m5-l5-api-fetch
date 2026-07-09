// ========================================
// VARIABLES GLOBALES COMPARTIDAS
// ========================================

const estado = document.getElementById("estado");
const listaCursos = document.getElementById("lista-cursos");
const mensajeDetalle = document.getElementById("mensaje-detalle");
const contenidoDetalle = document.getElementById("contenido-detalle");

const inputCursoId = document.getElementById("cursoId");
const btnBuscarAlumnos = document.getElementById("btnBuscarAlumnos");
const estadoAlumnos = document.getElementById("estado-alumnos");
const cantidadAlumnos = document.getElementById("cantidad-alumnos");
const listaAlumnosCurso = document.getElementById("lista-alumnos-curso");

const API_URL = "http://localhost:4100";
const API_KEY = "f298793d-7c0b-42c9-be21-e6ab00934f5d";

function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ========================================
// EJERCICIO 1 Y 2
// ========================================

async function cargarCursosConBoton() {
  try {
    estado.textContent = "Cargando cursos...";
    listaCursos.innerHTML = "";

    const response = await fetch(`${API_URL}/api/cursos`, {
      headers: {
        "x-api-key": API_KEY
      }
    });

    if (!response.ok) {
      throw new Error("No se pudieron cargar los cursos");
    }

    const cursos = await response.json();

    await esperar(2000);

    estado.textContent = "";

    cursos.forEach((curso) => {
      const tarjeta = document.createElement("article");
      tarjeta.classList.add("curso");

      tarjeta.innerHTML = `
        <h2>${curso.nombre}</h2>
        <p>Cantidad de alumnos: ${curso.cantidadAlumnos}</p>
        <button>Ver detalle</button>
      `;

      const boton = tarjeta.querySelector("button");

      boton.addEventListener("click", () => {
        cargarDetalleCurso(curso.id);
      });

      listaCursos.appendChild(tarjeta);
    });
  } catch (error) {
    estado.textContent = "Error al cargar los cursos.";
    estado.classList.add("error");
    console.error(error);
  }
}

async function cargarDetalleCurso(id) {
  try {
    mensajeDetalle.textContent = "Cargando detalle del curso...";
    contenidoDetalle.innerHTML = "";

    const response = await fetch(`${API_URL}/api/cursos/${id}`, {
      headers: {
        "x-api-key": API_KEY
      }
    });

    if (!response.ok) {
      throw new Error("No se pudo cargar el detalle del curso");
    }

    const curso = await response.json();

    await esperar(2000);

    mensajeDetalle.textContent = "";

    let alumnosHTML = "";

    curso.alumnos.forEach((alumno) => {
      alumnosHTML += `
        <div class="alumno">
          <strong>${alumno.nombre} ${alumno.apellido}</strong> - Edad: ${alumno.edad}
        </div>
      `;
    });

    contenidoDetalle.innerHTML = `
      <h3>${curso.nombre}</h3>
      <p>Total de alumnos: ${curso.alumnos.length}</p>
      <div>${alumnosHTML}</div>
    `;
  } catch (error) {
    mensajeDetalle.textContent = "Error al cargar el detalle del curso.";
    console.error(error);
  }
}

// ========================================
// EJERCICIO 3
// ========================================

btnBuscarAlumnos.addEventListener("click", cargarAlumnosCurso);

async function cargarAlumnosCurso() {
  const id = inputCursoId.value.trim();

  if (id === "") {
    estadoAlumnos.textContent = "Por favor, escribe un ID de curso.";
    estadoAlumnos.classList.add("error");
    cantidadAlumnos.textContent = "";
    listaAlumnosCurso.innerHTML = "";
    return;
  }

  try {
    estadoAlumnos.classList.remove("error");
    estadoAlumnos.textContent = "Cargando alumnos...";
    cantidadAlumnos.textContent = "";
    listaAlumnosCurso.innerHTML = "";

    const response = await fetch(`${API_URL}/api/cursos/${id}/alumnos`, {
      headers: {
        "x-api-key": API_KEY
      }
    });

    if (!response.ok) {
      throw new Error("No se pudieron obtener los alumnos");
    }

    const alumnos = await response.json();

    await esperar(2000);

    estadoAlumnos.textContent = "";
    cantidadAlumnos.textContent = `Cantidad de alumnos: ${alumnos.length}`;

    alumnos.forEach((alumno) => {
      const div = document.createElement("div");
      div.classList.add("alumno");

      div.innerHTML = `
        <strong>${alumno.nombre} ${alumno.apellido}</strong> - Edad: ${alumno.edad}
      `;

      listaAlumnosCurso.appendChild(div);
    });
  } catch (error) {
    estadoAlumnos.textContent = "Error al cargar los alumnos del curso.";
    estadoAlumnos.classList.add("error");
    cantidadAlumnos.textContent = "";
    listaAlumnosCurso.innerHTML = "";
    console.error(error);
  }
}

// ========================================
// SELECTORES EJERCICIO 4
// ========================================

const estadoTabla = document.getElementById("estado-tabla");
const total = document.getElementById("total");
const cuerpo = document.getElementById("cuerpo");

// ========================================
// EJERCICIO 4 - TABLA DE TODOS LOS ALUMNOS
// ========================================

async function cargarTablaAlumnos() {
  try {
    estadoTabla.textContent = "Cargando alumnos...";
    cuerpo.innerHTML = "";
    total.textContent = "0";

    const response = await fetch(`${API_URL}/api/alumnos`, {
      headers: {
        "x-api-key": API_KEY
      }
    });

    if (!response.ok) {
      throw new Error("No se pudieron cargar los alumnos");
    }

    const alumnos = await response.json();

    await esperar(2000);

    estadoTabla.textContent = "";
    total.textContent = alumnos.length;

    alumnos.forEach((alumno) => {
      const fila = document.createElement("tr");

      fila.innerHTML = `
        <td>${alumno.nombre}</td>
        <td>${alumno.apellido}</td>
        <td>${alumno.edad}</td>
        <td>${alumno.cursoNombre}</td>
      `;

      cuerpo.appendChild(fila);
    });
  } catch (error) {
    estadoTabla.textContent = "Error al cargar la tabla de alumnos.";
    estadoTabla.classList.add("error");
    console.error(error);
  }
}

// ========================================
// SELECTORES EJERCICIO 5
// ========================================

const alumnoIdInput = document.getElementById("alumnoId");
const btnBuscarAlumno = document.getElementById("btnBuscarAlumno");
const mensajeAlumno = document.getElementById("mensaje-alumno");
const fichaAlumno = document.getElementById("ficha-alumno");

// ========================================
// EJERCICIO 5 - FICHA DE UN ALUMNO
// ========================================

btnBuscarAlumno.addEventListener("click", cargarFichaAlumno);

async function cargarFichaAlumno() {
  const id = alumnoIdInput.value.trim();

  if (id === "") {
    mensajeAlumno.textContent = "Por favor, escribe un ID de alumno.";
    mensajeAlumno.classList.add("error");
    fichaAlumno.innerHTML = "";
    return;
  }

  try {
    mensajeAlumno.classList.remove("error");
    mensajeAlumno.textContent = "Cargando alumno...";
    fichaAlumno.innerHTML = "";

    const response = await fetch(`${API_URL}/api/alumnos/${id}`, {
      headers: {
        "x-api-key": API_KEY
      }
    });

    if (!response.ok) {
      if (response.status === 404) {
        mensajeAlumno.textContent = "Alumno no encontrado.";
        fichaAlumno.innerHTML = "";
        return;
      }

      throw new Error("Error al obtener el alumno");
    }

    const alumno = await response.json();

    await esperar(2000);

    mensajeAlumno.textContent = "";

    fichaAlumno.innerHTML = `
      <p><strong>Nombre:</strong> ${alumno.nombre}</p>
      <p><strong>Apellido:</strong> ${alumno.apellido}</p>
      <p><strong>Edad:</strong> ${alumno.edad}</p>
      <p><strong>Curso:</strong> ${alumno.cursoNombre}</p>
    `;
  } catch (error) {
    mensajeAlumno.textContent = "Ocurrió un error al cargar la ficha del alumno.";
    mensajeAlumno.classList.add("error");
    fichaAlumno.innerHTML = "";
    console.error(error);
  }
}

// ========================================
// INICIO
// ========================================

cargarCursosConBoton();
cargarTablaAlumnos();