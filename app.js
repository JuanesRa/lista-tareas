// Lista de tareas - versión base
// Por ahora solo se pueden agregar tareas y verlas en la lista.

let tareas = [];
let siguienteId = 1;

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

function mostrar() {
  lista.innerHTML = "";

  tareas.forEach((t) => {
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

    lista.appendChild(li);
  });
}

mostrar();
