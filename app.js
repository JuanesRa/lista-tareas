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
    lista.appendChild(li);
  });
}

mostrar();
