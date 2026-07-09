// ========================================
// Ejercicio 1 - Lista de cursos
// ========================================

const estado = document.getElementById("estado");
const listaCursos = document.getElementById("lista-cursos");

function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function obtenerCursos() {
  try {
    const response = await fetch("http://localhost:4100/api/cursos", {
      headers: {
        "x-api-key": "f298793d-7c0b-42c9-be21-e6ab00934f5d"
      }
    });

    if (!response.ok) {
      throw new Error("No se pudieron obtener los cursos");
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
      `;

      listaCursos.appendChild(tarjeta);
    });
  } catch (error) {
    estado.textContent = "Error al cargar los cursos.";
    estado.classList.add("error");
    console.error(error);
  }
}

obtenerCursos();

// ========================================
// Ejercicio 2 - Detalle de un curso con sus alumnos
// ========================================