const botonMenu = document.querySelector(".menu-toggle");
const encabezado = document.querySelector("header");

if (botonMenu && encabezado) {
  botonMenu.addEventListener("click", () => {
    const abierto = botonMenu.getAttribute("aria-expanded") === "true";
    botonMenu.setAttribute("aria-expanded", String(!abierto));
    botonMenu.setAttribute("aria-label", abierto ? "Abrir menú" : "Cerrar menú");
    encabezado.classList.toggle("menu-abierto", !abierto);
  });

  document.querySelectorAll("header nav a").forEach(enlace => {
    enlace.addEventListener("click", () => {
      botonMenu.setAttribute("aria-expanded", "false");
      botonMenu.setAttribute("aria-label", "Abrir menú");
      encabezado.classList.remove("menu-abierto");
    });
  });
}

const animales = [
  {nombre: "Max", especie: "Perro", edad: "2 años", desc: "Juguetón y sociable con niños.", imagen: "../IMG/max perro 1.jpg"},
  {nombre: "Luna", especie: "Gato", edad: "10 meses", desc: "Tranquila y cariñosa.", imagen: "../IMG/luna gato1.jpg"},
  {nombre: "Toby", especie: "Perro", edad: "5 años", desc: "Ideal para casa con patio.", imagen: "../IMG/toby perrito.jpg"},
  {nombre: "Mia", especie: "Gato", edad: "1 año y medio", desc: "Independiente y juguetona.", imagen: "../IMG/mia gato 2.jpg"},
  {nombre: "Bigotes", especie: "Gato", edad: "Edad no especificada", desc: "En busca de un hogar.", imagen: "../IMG/bigotes.jpeg"}
];

const lista = document.getElementById("lista-animales");
const filtro = document.getElementById("filtro");

if (lista && filtro) {
  function pintar() {
    lista.textContent = "";
    animales
      .filter(animal => !filtro.value || animal.especie === filtro.value)
      .forEach(animal => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta";
        tarjeta.innerHTML = `
          <img class="foto-animal" src="${animal.imagen}" alt="${animal.nombre}, ${animal.especie} en adopción">
          <span class="etiqueta">${animal.especie}</span>
          <h3>${animal.nombre}</h3>
          <p>${animal.edad}. ${animal.desc}</p>
          <a class="boton" href="#registro">Solicitar adopción</a>`;
        lista.appendChild(tarjeta);
      });
  }

  filtro.addEventListener("change", pintar);
  pintar();
}

const formularioRegistro = document.getElementById("form-registro");
if (formularioRegistro) {
  const reglas = {
    cedula: valor => /^\d{6,10}$/.test(valor) ? "" : "La cédula debe ser un número entero de 6 a 10 dígitos.",
    nombres: valor => valor.trim().length >= 2 ? "" : "Ingresa tu nombre.",
    edad: valor => /^\d+$/.test(valor) && +valor >= 18 && +valor <= 120 ? "" : "La edad debe ser un número entero mayor o igual a 18.",
    correo: valor => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor) ? "" : "Ingresa un correo válido.",
    clave: valor => valor.length >= 8 ? "" : "La contraseña debe tener al menos 8 caracteres."
  };

  formularioRegistro.addEventListener("submit", evento => {
    evento.preventDefault();
    let valido = true;

    for (const campo in reglas) {
      const mensaje = reglas[campo](formularioRegistro.elements[campo].value);
      document.getElementById(`e-${campo}`).textContent = mensaje;
      formularioRegistro.elements[campo].setAttribute("aria-invalid", mensaje ? "true" : "false");
      if (mensaje) valido = false;
    }

    document.getElementById("mensaje").textContent = valido
      ? "¡Registro válido! (en la versión final se enviará al BackEnd)"
      : "";
    if (valido) formularioRegistro.reset();
  });
}
