function cambiarColor() {
  document.getElementById("texto").style.color = "purple";
}

function crearParrafo() {
  let nuevo = document.createElement("p");
  nuevo.textContent = "Nuevo párrafo";
  document.getElementById("contenedor").appendChild(nuevo);
}

function eliminarUltimo() {
  let lista = document.getElementById("lista");
  if (lista.lastElementChild) {
    lista.removeChild(lista.lastElementChild);
  }
}

function cambiarTexto() {
  document.getElementById("titulo").textContent = "ADIOS";
}

function restaurarTexto() {
  document.getElementById("titulo").textContent = "HOLITA";
}

function mostrarOcultar() {
  let caja = document.getElementById("caja");
  if (caja.style.display === "none") {
    caja.style.display = "block";
  } else {
    caja.style.display = "none";
  }
}
