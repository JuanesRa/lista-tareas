// Lista de tareas - versión base
// Por ahora solo se pueden agregar tareas y verlas en la lista.

let tareas = JSON.parse(localStorage.getItem("tareas") || "[]");
let siguienteId = Number(localStorage.getItem("siguienteId") || 1);
let filtro = "todas";

const formulario = document.getElementById("formulario");
const entrada = document.getElementById("entrada");
const lista = document.getElementById("lista");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = entrada.value.trim();
  if (texto === "") return;

  tareas.push({ id: siguienteId++, texto: texto, completada: false });
  entrada.value = "";
  mostrar();
});

function guardar() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
  localStorage.setItem("siguienteId", String(siguienteId));
}

function tareasVisibles() {
  if (filtro === "pendientes") return tareas.filter((t) => !t.completada);
  if (filtro === "completadas") return tareas.filter((t) => t.completada);
  return tareas;
}

document.querySelectorAll("#filtros button").forEach((boton) => {
  boton.addEventListener("click", () => {
    filtro = boton.dataset.filtro;
    mostrar();
  });
});

function mostrar() {
  guardar();
  lista.innerHTML = "";

  tareasVisibles().forEach((t) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = t.texto;

    li.appendChild(span);

    if (t.completada) li.classList.add("completada");

    const casilla = document.createElement("input");
    casilla.type = "checkbox";
    casilla.checked = t.completada;
    casilla.addEventListener("change", () => {
      t.completada = casilla.checked;
      mostrar();
    });
    li.appendChild(casilla);

    const botonEditar = document.createElement("button");
    botonEditar.textContent = "Editar";
    botonEditar.addEventListener("click", () => {
      const nuevoTexto = prompt("Editar tarea:", t.texto);
      if (nuevoTexto !== null && nuevoTexto.trim() !== "") {
        t.texto = nuevoTexto.trim();
        mostrar();
      }
    });
    li.appendChild(botonEditar);

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.addEventListener("click", () => {
      tareas = tareas.filter((x) => x.id !== t.id);
      mostrar();
    });
    li.appendChild(botonEliminar);

    lista.appendChild(li);
  });
}

mostrar();
