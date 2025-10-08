// 1. Mostrar el nombre escrito en el input
function mostrarNombre() {
  const nombre = document.getElementById("nombreInput").value;
  const mensaje = document.getElementById("mensaje");
  mensaje.textContent = `Hola, ${nombre}! Bienvenido a mi página con Bootstrap.`;
}

// 2. Cambiar el título
function cambiarTitulo() {
  const titulo = document.getElementById("titulo");
  titulo.textContent = "Título cambiado con JavaScript 🎉";
}

// 3. Cambiar el color del texto del párrafo
function cambiarColor() {
  const mensaje = document.getElementById("mensaje");
  mensaje.style.color = mensaje.style.color === "red" ? "black" : "red";
}

// 4. Ocultar el texto
function ocultarTexto() {
  document.getElementById("mensaje").style.display = "none";
}

// 5. Mostrar el texto
function mostrarTexto() {
  document.getElementById("mensaje").style.display = "block";
}
