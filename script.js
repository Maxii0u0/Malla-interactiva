document.addEventListener('DOMContentLoaded', () => {
  const yearsContainer = document.getElementById("yearsContainer");
  const progresoBarra = document.getElementById("progresoBarra");
  const progresoTexto = document.getElementById("progreso-texto");

  const totalMaterias = materias.length;
  let materiasAprobadas = 0;

  const materiasPorAnio = {};
  const aprobadasSet = new Set();

  // Agrupar materias por año
  materias.forEach((materia) => {
    if (!materiasPorAnio[materia.anio]) {
      materiasPorAnio[materia.anio] = [];
    }
    materiasPorAnio[materia.anio].push(materia);
  });

  // Crear un mapa para acceso rápido por código
  const materiasMap = {};
  materias.forEach(m => materiasMap[m.codigo] = m);

  // Función para saber si una materia puede habilitarse (todas sus correlativas aprobadas)
  function puedeHabilitar(materia) {
    return materia.correlativas.every(correlativa => aprobadasSet.has(correlativa));
  }

  // Actualizar bloqueo y estilos de todas las materias
  function actualizarBloqueos() {
    materias.forEach(materia => {
      const checkbox = document.getElementById(materia.codigo);
      if (!checkbox) return;
      const tarjeta = checkbox.parentElement;

      if (puedeHabilitar(materia) || aprobadasSet.has(materia.codigo)) {
        checkbox.disabled = false;
        tarjeta.classList.remove("bloqueada");
      } else {
        checkbox.disabled = true;
        checkbox.checked = false;
        tarjeta.classList.add("bloqueada");
        if (aprobadasSet.has(materia.codigo)) {
          aprobadasSet.delete(materia.codigo);
          materiasAprobadas--;
        }
      }
    });
  }

  // Crear columnas y materias
  for (let anio = 1; anio <= 5; anio++) {
    const columna = document.createElement("div");
    columna.classList.add("year-column");
    columna.dataset.anio = anio;

    const titulo = document.createElement("h3");
    titulo.textContent = `${anio}° Año`;
    columna.appendChild(titulo);

    (materiasPorAnio[anio] || []).forEach((materia) => {
      const tarjeta = document.createElement("div");
      tarjeta.classList.add("materia");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = materia.codigo;

      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          aprobadasSet.add(materia.codigo);
          materiasAprobadas++;
          tarjeta.classList.add("aprobada");
        } else {
          aprobadasSet.delete(materia.codigo);
          materiasAprobadas--;
          tarjeta.classList.remove("aprobada");
        }
        actualizarBloqueos();
        actualizarProgreso();
      });

      const etiqueta = document.createElement("label");
      etiqueta.htmlFor = materia.codigo;
      etiqueta.innerHTML = `<strong>${materia.nombre}</strong><br><small>${materia.regimen}</small>`;

      tarjeta.appendChild(checkbox);
      tarjeta.appendChild(etiqueta);
      columna.appendChild(tarjeta);
    });

    yearsContainer.appendChild(columna);
  }

  // Inicializar bloqueo y progreso
  actualizarBloqueos();
  actualizarProgreso();

  function actualizarProgreso() {
    const porcentaje = Math.round((materiasAprobadas / totalMaterias) * 100);
    progresoBarra.style.width = `${porcentaje}%`;
    progresoTexto.textContent = `${porcentaje}% completado`;
  }

  // --- FUNCIONALIDAD PARA AÑADIR MATERIA NUEVA ---

  const formAddMateria = document.getElementById("formAddMateria");
  const inputCodigo = document.getElementById("inputCodigo");
  const inputNombre = document.getElementById("inputNombre");
  const inputAnio = document.getElementById("inputAnio");
  const inputRegimen = document.getElementById("inputRegimen");
  const inputCorrelativas = document.getElementById("inputCorrelativas");

  // Función para crear el elemento DOM de una materia y agregarlo a la columna correspondiente
  function crearElementoMateria(materia) {
    let columna = document.querySelector(`.year-column[data-anio="${materia.anio}"]`);
    if (!columna) {
      // Si no existe la columna para ese año, crearla
      columna = document.createElement("div");
      columna.classList.add("year-column");
      columna.dataset.anio = materia.anio;
      columna.innerHTML = `<h3>${materia.anio}° Año</h3>`;
      yearsContainer.appendChild(columna);
    }

    const divMateria = document.createElement("div");
    divMateria.classList.add("materia");
    divMateria.id = `materia-${materia.codigo}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = materia.codigo;
    checkbox.checked = aprobadasSet.has(materia.codigo);
    checkbox.disabled = !puedeHabilitar(materia) && !aprobadasSet.has(materia.codigo);

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        aprobadasSet.add(materia.codigo);
      } else {
        aprobadasSet.delete(materia.codigo);
      }
      actualizarBloqueos();
      actualizarProgreso();
    });

    const label = document.createElement("label");
    label.htmlFor = materia.codigo;
    label.textContent = `${materia.codigo} - ${materia.nombre}`;

    divMateria.appendChild(checkbox);
    divMateria.appendChild(label);

    if (aprobadasSet.has(materia.codigo)) {
      divMateria.classList.add("aprobada");
    } else if (!puedeHabilitar(materia)) {
      divMateria.classList.add("bloqueada");
    }

    columna.appendChild(divMateria);
  }

  // Función para agregar materia al arreglo y actualizar DOM
  function agregarMateria(materia) {
    if (materiasMap[materia.codigo]) {
      alert("Ya existe una materia con ese código.");
      return false;
    }

    materias.push(materia);
    materiasMap[materia.codigo] = materia;

    crearElementoMateria(materia);

    actualizarBloqueos();
    actualizarProgreso();

    return true;
  }

  if (formAddMateria) {
    formAddMateria.addEventListener("submit", (e) => {
      e.preventDefault();

      const codigo = inputCodigo.value.trim();
      const nombre = inputNombre.value.trim();
      const anio = parseInt(inputAnio.value);
      const regimen = inputRegimen.value;
      const correlativasRaw = inputCorrelativas.value.trim();

      if (!codigo || !nombre || !anio || !regimen) {
        alert("Por favor, complete todos los campos obligatorios.");
        return;
      }

      const correlativas = correlativasRaw
        ? correlativasRaw.split(",").map(c => c.trim()).filter(c => c.length > 0)
        : [];

      const nuevaMateria = {
        codigo,
        nombre,
        regimen,
        anio,
        correlativas,
      };

      const exito = agregarMateria(nuevaMateria);
      if (exito) {
        formAddMateria.reset();
      }
    });
  }

  // --- FUNCIONALIDAD MODAL Y AGENDA EXÁMENES ---

  const btnAbrirFormulario = document.getElementById('btnAbrirFormulario');
  const modalFormulario = document.getElementById('modalFormulario');
  const cerrarModal = document.getElementById('cerrarModal');
  const formAgregarExamen = document.getElementById('formAgregarExamen');
  const agenda = document.getElementById('agenda');

  btnAbrirFormulario.addEventListener('click', () => {
    modalFormulario.style.display = 'block';
  });

  cerrarModal.addEventListener('click', () => {
    modalFormulario.style.display = 'none';
  });

  window.addEventListener('click', (event) => {
    if (event.target === modalFormulario) {
      modalFormulario.style.display = 'none';
    }
  });

  formAgregarExamen.addEventListener('submit', (event) => {
    event.preventDefault();

    const materia = document.getElementById('inputMateria').value.trim();
    const fecha = document.getElementById('inputFecha').value;
    const hora = document.getElementById('inputHora').value;

    if (!materia || !fecha || !hora) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    const examenDiv = document.createElement('div');
    examenDiv.classList.add('agenda-item');
    examenDiv.textContent = `${materia} - ${fecha} a las ${hora}`;

    agenda.appendChild(examenDiv);

    formAgregarExamen.reset();
    modalFormulario.style.display = 'none';
  });
});
